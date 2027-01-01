using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed class TripOperations(AppDbContext db, ITicketTokens tokens, TimeProvider clock)
{
    public async Task<ScanView> Scan(int staffId, int tripId, ScanRequest request, CancellationToken ct)
    {
        var assigned = db.OperatorTrips(staffId).Where(t => t.Id == tripId);
        if (!await assigned.AnyAsync(ct))
            return await RejectUnassigned(staffId, tripId, ct);

        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(tripId, ct);
        // Assignment changes take the same trip lock. Recheck after waiting, before token lookup.
        if (!await assigned.AnyAsync(ct))
        {
            var denied = await RejectUnassigned(staffId, tripId, ct);
            await tx.CommitAsync(ct);
            return denied;
        }
        Ticket? ticket = null;
        if (request.QrToken is { Length: 43 })
        {
            var hash = tokens.Hash(request.QrToken);
            ticket = await db.Tickets.Include(t => t.Payment).SingleOrDefaultAsync(t => t.TokenHash == hash, ct);
        }
        var now = clock.GetUtcNow();
        var result = ticket?.Scan(trip, now) ?? ScanResult.Invalid;
        // Never disclose passenger information from a different trip.
        ScannedTicket? details = null;
        if (ticket != null && result is ScanResult.Valid or ScanResult.AlreadyUsed)
        {
            details = await (
                from student in db.Students
                from boarding in db.RouteStops
                from alighting in db.RouteStops
                where student.Id == ticket.StudentId && boarding.Id == ticket.BoardingRouteStopId
                    && alighting.Id == ticket.AlightingRouteStopId
                select new ScannedTicket(ticket.Id, student.FullName, trip.Route.Name, trip.Route.Direction,
                    trip.DepartureAt, boarding.Stop.Name, alighting.Stop.Name, trip.Bus.Name,
                    trip.Bus.PlateNumber, ticket.Status)).SingleAsync(ct);
        }
        db.TicketScans.Add(new TicketScan
        {
            TripId = tripId, TicketId = result == ScanResult.WrongTrip ? null : ticket?.Id,
            StaffId = staffId, ScannedAt = now, Result = result
        });
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return new ScanView(result, details);
    }

    private async Task<ScanView> RejectUnassigned(int staffId, int tripId, CancellationToken ct)
    {
        // Keep an audit trail of the attempt. A missing trip has nothing to attach the row to.
        if (await db.Trips.AnyAsync(t => t.Id == tripId, ct))
        {
            db.TicketScans.Add(new TicketScan
            {
                TripId = tripId, TicketId = null, StaffId = staffId,
                ScannedAt = clock.GetUtcNow(), Result = ScanResult.UnauthorizedOperator
            });
            await db.SaveChangesAsync(ct);
        }
        return new(ScanResult.UnauthorizedOperator, null);
    }

    public async Task<Page<ManifestPassenger>> Passengers(int ownerId, int tripId, int page, int pageSize, CancellationToken ct)
    {
        await db.RequireOwner(ownerId, tripId, ct);
        var trips = db.OperatorTrips(ownerId, ownerOnly: true);
        return await db.Tickets.AsNoTracking()
            .Where(t => t.TripId == tripId && t.Status != TicketStatus.Cancelled && trips.Any(a => a.Id == t.TripId))
            .OrderBy(t => t.Id)
            .Select(t => new ManifestPassenger(t.Id, t.Payment.Student.FullName, t.BoardingRouteStopId,
                t.AlightingRouteStopId, t.Status)).ReadPage(page, pageSize, ct);
    }

    public async Task<List<ManifestStop>> Manifest(int staffId, int tripId, CancellationToken ct)
    {
        await using var tx = await db.Database.BeginTransactionAsync(System.Data.IsolationLevel.RepeatableRead, ct);
        var trip = await db.OperatorTrips(staffId, ownerOnly: true).Where(t => t.Id == tripId)
            .Select(t => new { t.RouteId, t.DepartureAt }).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("AssignedOwnerRequired", ErrorKind.Forbidden);
        var stops = await db.RouteStops.Where(s => s.RouteId == trip.RouteId).OrderBy(s => s.StopOrder)
            .Select(s => new { s.Id, s.StopId, s.Stop.Name, s.StopOrder, s.ArrivalOffsetMinutes }).ToListAsync(ct);

        // Both totals come from one statement so a concurrent sale cannot affect just one count.
        var active = db.Tickets.Where(t => t.TripId == tripId && t.Status != TicketStatus.Cancelled);
        var movements = active.Select(t => new { Id = t.BoardingRouteStopId, Board = 1, Alight = 0 })
            .Concat(active.Select(t => new { Id = t.AlightingRouteStopId, Board = 0, Alight = 1 }));
        var counts = await movements.GroupBy(m => m.Id)
            .Select(g => new { Id = g.Key, Board = g.Sum(m => m.Board), Alight = g.Sum(m => m.Alight) })
            .ToDictionaryAsync(m => m.Id, ct);

        await tx.CommitAsync(ct);
        return stops.Select((s, index) =>
        {
            var count = counts.GetValueOrDefault(s.Id);
            return new ManifestStop(s.Id, s.StopId, s.Name, s.StopOrder,
                trip.DepartureAt.AddMinutes(s.ArrivalOffsetMinutes), count?.Board ?? 0, count?.Alight ?? 0,
                index == 0 || index == stops.Count - 1 || count != null);
        }).ToList();
    }
}
