using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Api;

// Explicit offline command. Use the same services and transactions as the API.
internal static class DemoSeed
{
    internal static async Task Run(WebApplication app, CancellationToken ct)
    {
        await using var scope = app.Services.CreateAsyncScope();
        var services = scope.ServiceProvider;
        var db = services.GetRequiredService<AppDbContext>();
        if (!db.Database.GetDbConnection().Database.EndsWith("_demo", StringComparison.Ordinal))
            throw new RuleException("DedicatedDemoDatabaseRequired");
        await db.Database.OpenConnectionAsync(ct);
        // Hold the session lock through the independent service transactions.
        if (!await db.Database.SqlQueryRaw<bool>("SELECT pg_try_advisory_lock(137103) AS \"Value\"").SingleAsync(ct))
            throw new RuleException("DemoSetupInProgress");
        try
        {
            if (await db.AuditLogs.AnyAsync(a => a.Action == "DemoSeeded", ct))
            {
                Console.WriteLine("Demo already seeded. Existing scenarios unchanged.");
                return;
            }
            if (await db.Users.CountAsync(ct) != 1 || await db.Universities.AnyAsync(ct) ||
                await db.Cities.AnyAsync(ct) || await db.Buses.AnyAsync(ct))
                throw new RuleException("ExpectedFreshDemoWithOneAdministrator");

            var admin = await db.Users.Select(u => u.Id).SingleAsync(ct);
            var secrets = new[] { "Owner", "Staff", "Student", "SecondStudent" }
                .Select(name => app.Configuration[$"Demo:{name}Password"] ?? "").ToArray();
            if (secrets.Any(string.IsNullOrWhiteSpace) || secrets.Distinct().Count() != secrets.Length)
                throw new RuleException("DistinctDemoPasswordsRequired");
            if (app.Configuration.GetValue<bool>("MockPayment:Decline"))
                throw new RuleException("DisableMockDeclinesForDemoSetup");
            // Verify key access before persisting any scenario data.
            var tokens = services.GetRequiredService<ITicketTokens>();
            var probe = tokens.Create();
            if (tokens.Hash(tokens.Reveal(probe.Protected)) != probe.Hash)
                throw new RuleException("DemoKeyCheckFailed");
            var users = services.GetRequiredService<UserService>();
            var catalog = services.GetRequiredService<CatalogService>();
            var fleet = services.GetRequiredService<FleetService>();
            var routes = services.GetRequiredService<RouteService>();
            var trips = services.GetRequiredService<TripSchedulingService>();
            var ticketing = services.GetRequiredService<TicketService>();
            var owner = await users.Provision(admin, new("owner@masar.test", "+12025550101", secrets[0], MasarRoles.BusOwner), ct);
            var staff = await users.Provision(admin, new("staff@masar.test", "+12025550102", secrets[1], MasarRoles.BusStaff), ct);
            var university = await catalog.SaveUniversity(null, new("Demo University"), ct);
            var city = await catalog.SaveCity(null, new("Demo City"), ct);
            var town = await catalog.SaveStop(null, new("Central Square", city.Id), ct);
            var campus = await catalog.SaveStop(null, new("Campus Gate", city.Id, university.Id), ct);
            var student = await users.Register(new("Demo Student", "student@masar.test", "+12025550103", secrets[2], university.Id), ct);
            var other = await users.Register(new("Second Student", "second@masar.test", "+12025550104", secrets[3], university.Id), ct);
            var bus = await fleet.Save(admin, null, new(owner.Id, "DEMO-01", 12, Name: "Campus Shuttle"), ct);
            await fleet.ChangeMember(admin, bus.Id, staff.Id, true, ct);
            var outbound = await routes.Save(admin, null, new("To Campus", university.Id, Direction.Outbound,
                [new(town.Id, 0, 0), new(campus.Id, 1, 20)]), ct);
            var inbound = await routes.Save(admin, null, new("To Town", university.Id, Direction.Return,
                [new(campus.Id, 0, 0), new(town.Id, 1, 20)]), ct);

            var now = services.GetRequiredService<TimeProvider>().GetUtcNow();
            async Task<BookingRequest> Schedule(RouteView route, int minutes)
            {
                var start = now.AddMinutes(minutes);
                var trip = await trips.Save(admin, null, new(route.Id, bus.Id, start, start.AddMinutes(25), 7.50m), ct);
                await fleet.ReplaceStaff(admin, trip.Id, new([owner.Id, staff.Id]), ct);
                return new(trip.Id, route.Stops[0].RouteStopId, route.Stops[1].RouteStopId);
            }
            var scan = await Schedule(outbound, 45);
            var later = await Schedule(inbound, 180);
            var first = await ticketing.Reserve(student.UserId, scan, ct);
            var issued = await ticketing.Pay(student.UserId, first.Id, new("demo-issue"), ct);
            var second = await ticketing.Reserve(other.UserId, later, ct);
            var cancelled = await ticketing.Pay(other.UserId, second.Id, new("demo-cancel"), ct);
            await ticketing.Cancel(other.UserId, cancelled.Id, ct);
            var hold = await ticketing.Reserve(student.UserId, later, ct);
            db.AuditLogs.Add(new AuditLog { ActorId = admin, Action = "DemoSeeded", ResourceId = bus.Id, CreatedAt = now });
            await db.SaveChangesAsync(ct);
            Console.WriteLine($"Scan trip {scan.TripId}, ticket {issued.Id}. Return trip {later.TripId}, " +
                $"booking {hold.Id} expires {hold.ExpiresAt:O}. Ticket {cancelled.Id} awaits refund.");
        }
        finally
        {
            await db.Database.ExecuteSqlRawAsync("SELECT pg_advisory_unlock(137103)", CancellationToken.None);
        }
    }
}
