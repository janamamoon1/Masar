using Masar.Application;
using Masar.Domain;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure.Persistence;

internal static class Operations
{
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
