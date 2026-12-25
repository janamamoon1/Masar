using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace Masar.Infrastructure;

public sealed class FleetService(AppDbContext db, TimeProvider clock)
{
    public Task<List<Bus>> List(CancellationToken ct) =>
        db.Buses.AsNoTracking().OrderBy(b => b.PlateNumber).ToListAsync(ct);

    public async Task<Bus> Details(int id, CancellationToken ct) =>
        await db.Buses.AsNoTracking().SingleOrDefaultAsync(b => b.Id == id, ct)
        ?? throw new RuleException("BusNotFound", ErrorKind.Missing);

    private async Task<Bus> LockBus(int id, CancellationToken ct) =>
        await db.Buses.FromSql($"SELECT * FROM \"Buses\" WHERE \"Id\" = {id} FOR NO KEY UPDATE")
            .SingleOrDefaultAsync(ct) ?? throw new RuleException("BusNotFound", ErrorKind.Missing);

    public async Task<Bus> Save(int actor, int? id, BusRequest request, CancellationToken ct)
    {
        var plate = request.ValidatePlate();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        if (!await db.Users.AnyAsync(u => u.Id == request.OwnerId, ct))
            throw new RuleException("UnknownOwner", ErrorKind.Invalid);

        Bus bus;
        if (id is int busId)
        {
            bus = await LockBus(busId, ct);
            if (bus.OwnerId != request.OwnerId)
            {
                await EnsureUnassigned(busId, bus.OwnerId, ct);
                if (await db.BusMembers.AnyAsync(m => m.BusId == busId && m.UserId == request.OwnerId, ct))
                    throw new RuleException("OwnerAlreadyMember");
            }
            bus.OwnerId = request.OwnerId;
            bus.Capacity = request.Capacity;
            bus.PlateNumber = plate;
        }
        else
        {
            bus = new Bus { OwnerId = request.OwnerId, Capacity = request.Capacity, PlateNumber = plate };
            db.Buses.Add(bus);
        }
        if (!string.IsNullOrWhiteSpace(request.Name))
            bus.Name = request.Name.Trim();
        bus.IsActive = request.IsActive;
        if (id.HasValue)
            db.Audit(actor, "BusUpdated", bus.Id, clock.GetUtcNow(), bus.OwnerId);
        try
        {
            await db.SaveChangesAsync(ct);
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
               { SqlState: PostgresErrorCodes.UniqueViolation, ConstraintName: "IX_Buses_PlateNumber" })
        {
            throw new RuleException("PlateAlreadyRegistered");
        }
        if (!id.HasValue)
        {
            db.Audit(actor, "BusCreated", bus.Id, clock.GetUtcNow(), bus.OwnerId);
            await db.SaveChangesAsync(ct);
        }
        await tx.CommitAsync(ct);
        return bus;
    }

    public async Task<List<int>> Members(int id, CancellationToken ct)
    {
        await Details(id, ct);
        return await db.BusMembers.Where(m => m.BusId == id).Select(m => m.UserId).Order().ToListAsync(ct);
    }

    public async Task ChangeMember(int actor, int id, int userId, bool add, CancellationToken ct)
    {
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var bus = await LockBus(id, ct);
        var member = await db.BusMembers.FindAsync([id, userId], ct);
        if (add)
        {
            if (bus.OwnerId == userId || member != null)
                throw new RuleException("AlreadyOnBus");
            if (!await db.Users.AnyAsync(u => u.Id == userId, ct))
                throw new RuleException("UnknownMember", ErrorKind.Invalid);
            db.BusMembers.Add(new BusMember { BusId = id, UserId = userId });
        }
        else
        {
            if (member == null)
                throw new RuleException("MemberNotFound", ErrorKind.Missing);
            await EnsureUnassigned(id, userId, ct);
            db.BusMembers.Remove(member);
        }
        db.Audit(actor, add ? "MemberAdded" : "MemberRemoved", id, clock.GetUtcNow(), userId);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
    }

    private async Task EnsureUnassigned(int busId, int userId, CancellationToken ct)
    {
        var active = db.Trips.Where(t => t.BusId == busId &&
            (t.Status == TripStatus.Scheduled || t.Status == TripStatus.InProgress));
        if (await db.TripStaff.AnyAsync(s => s.UserId == userId && active.Any(t => t.Id == s.TripId), ct))
            throw new RuleException("RemoveActiveAssignmentsFirst");
    }

    public async Task<List<int>> Staff(int tripId, CancellationToken ct)
    {
        if (!await db.Trips.AnyAsync(t => t.Id == tripId, ct))
            throw new RuleException("TripNotFound", ErrorKind.Missing);
        return await db.TripStaff.Where(s => s.TripId == tripId).Select(s => s.UserId).Order().ToListAsync(ct);
    }

    public async Task ReplaceStaff(int actor, int tripId, StaffRequest request, CancellationToken ct)
    {
        var users = request.UserIds.ToHashSet();
        if (users.Count != request.UserIds.Length)
            throw new RuleException("DuplicateAssignment", ErrorKind.Invalid);

        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var busId = await db.Trips.Where(t => t.Id == tripId).Select(t => (int?)t.BusId).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("TripNotFound", ErrorKind.Missing);
        var bus = await LockBus(busId, ct);
        var trip = await db.LockTrip(tripId, ct);
        if (trip.BusId != bus.Id || trip.Status is TripStatus.Cancelled or TripStatus.Completed)
            throw new RuleException("AssignmentClosed");

        var allowed = await db.BusMembers.Where(m => m.BusId == bus.Id).Select(m => m.UserId).ToListAsync(ct);
        if (!users.IsSubsetOf(allowed.Append(bus.OwnerId)))
            throw new RuleException("NotOnBus", ErrorKind.Invalid);

        var current = await db.TripStaff.Where(s => s.TripId == tripId).ToListAsync(ct);
        foreach (var staff in current.Where(s => !users.Contains(s.UserId)))
        {
            db.TripStaff.Remove(staff);
            db.Audit(actor, "StaffRemoved", tripId, clock.GetUtcNow(), staff.UserId);
        }
        foreach (var userId in users.Except(current.Select(s => s.UserId)))
        {
            db.TripStaff.Add(new TripStaff { TripId = tripId, UserId = userId });
            db.Audit(actor, "StaffAssigned", tripId, clock.GetUtcNow(), userId);
        }
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
    }

    public Task<List<Assignment>> Assignments(int userId, CancellationToken ct) =>
        db.Trips.Where(t => db.TripStaff.Any(s => s.TripId == t.Id && s.UserId == userId))
            .OrderBy(t => t.DepartureAt)
            .Select(t => new Assignment(t.Id, t.BusId, t.RouteId, t.DepartureAt, t.Status)).ToListAsync(ct);
}
