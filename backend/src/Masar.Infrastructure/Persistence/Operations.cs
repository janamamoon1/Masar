using Masar.Application;
using Masar.Domain;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure.Persistence;

internal static class Operations
{
    // Acquire the trip before student locks. Read state after the wait at READ COMMITTED.
    internal static async Task<Trip> LockTrip(this AppDbContext db, Guid id, CancellationToken ct) =>
        await db.Trips.FromSql($"SELECT * FROM \"Trips\" WHERE \"Id\" = {id} FOR NO KEY UPDATE")
            .Include(t => t.Route).Include(t => t.Bus).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("TripNotFound", ErrorKind.Missing);

    internal static void Audit(this AppDbContext db, Guid actor, string action, Guid resource,
        DateTimeOffset now, Guid? subject = null) =>
        db.AuditLogs.Add(new AuditLog
        {
            ActorId = actor, Action = action, ResourceId = resource, CreatedAt = now, SubjectUserId = subject
        });
}
