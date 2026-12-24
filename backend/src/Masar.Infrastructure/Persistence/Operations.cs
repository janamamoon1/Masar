using Masar.Application;
using Masar.Domain;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure.Persistence;

internal static class Operations
{
    // Both current Identity role and the operational relationship must still be present.
    internal static IQueryable<Trip> OperatorTrips(this AppDbContext db, int userId, bool ownerOnly = false)
    {
        var roles = from membership in db.UserRoles
                    join role in db.Roles on membership.RoleId equals role.Id
                    where membership.UserId == userId
                    select role.Name;
        return db.Trips.Where(t => db.TripStaff.Any(s => s.TripId == t.Id && s.UserId == userId) &&
            ((t.Bus.OwnerId == userId && roles.Contains(MasarRoles.BusOwner)) ||
             (!ownerOnly && roles.Contains(MasarRoles.BusStaff) &&
                db.BusMembers.Any(m => m.BusId == t.BusId && m.UserId == userId))));
    }

    internal static async Task RequireOwner(this AppDbContext db, int userId, int tripId, CancellationToken ct)
    {
        if (!await db.OperatorTrips(userId, ownerOnly: true).AnyAsync(t => t.Id == tripId, ct))
            throw new RuleException("AssignedOwnerRequired", ErrorKind.Forbidden);
    }

    // Expiry is time-based. No polling job or counter decrement is needed to free a seat.
    internal static IQueryable<Booking> ActiveBookings(this AppDbContext db, DateTimeOffset now) =>
        db.Bookings.Where(b => b.PaidAt == null && b.ReleasedAt == null && b.ExpiresAt > now);

    internal static Task<int> ReleaseBookings(this AppDbContext db, int tripId, DateTimeOffset now, CancellationToken ct) =>
        db.ActiveBookings(now).Where(b => b.TripId == tripId)
            .ExecuteUpdateAsync(set => set.SetProperty(b => b.ReleasedAt, now), ct);

    // Acquire the trip before student locks. Read state after the wait at READ COMMITTED.
    internal static async Task<Trip> LockTrip(this AppDbContext db, int id, CancellationToken ct) =>
        await db.Trips.FromSql($"SELECT * FROM \"Trips\" WHERE \"Id\" = {id} FOR NO KEY UPDATE")
            .Include(t => t.Route).Include(t => t.Bus).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("TripNotFound", ErrorKind.Missing);

    // Fleet and scheduling share the exact same bus lock across all writers.
    internal static async Task<Bus> LockBus(this AppDbContext db, int id, CancellationToken ct) =>
        await db.Buses.FromSql($"SELECT * FROM \"Buses\" WHERE \"Id\" = {id} FOR NO KEY UPDATE")
            .SingleOrDefaultAsync(ct) ?? throw new RuleException("BusNotFound", ErrorKind.Missing);

    internal static async Task<Route> LockRoute(this AppDbContext db, int id, CancellationToken ct) =>
        await db.Routes.FromSql($"SELECT * FROM \"Routes\" WHERE \"Id\" = {id} FOR NO KEY UPDATE")
            .SingleOrDefaultAsync(ct) ?? throw new RuleException("RouteNotFound", ErrorKind.Missing);

    internal static void Audit(this AppDbContext db, int actor, string action, int resource,
        DateTimeOffset now, int? subject = null) =>
        db.AuditLogs.Add(new AuditLog
        {
            ActorId = actor, Action = action, ResourceId = resource, CreatedAt = now, SubjectUserId = subject
        });
}
