using Masar.Application;
using System.Security.Cryptography;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Npgsql;
using Xunit;

namespace Masar.IntegrationTests;

public sealed class PostgresFactAttribute : FactAttribute
{
    public PostgresFactAttribute()
    {
        if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("MASAR_TEST_CONNECTION")))
            Skip = "Set MASAR_TEST_CONNECTION to run the PostgreSQL tests.";
    }
}

public sealed partial class TransportTests : IAsyncLifetime
{
    private sealed class TestClock : TimeProvider
    {
        public DateTimeOffset Now { get; set; } = DateTimeOffset.FromUnixTimeSeconds(DateTimeOffset.UtcNow.ToUnixTimeSeconds());
        public override DateTimeOffset GetUtcNow() => Now;
    }

    private readonly TestClock clock = new();
    private readonly string schema = $"masar_test_{Guid.NewGuid():N}";
    private int owner, alice, bob;
    private int first, second, third;
    private int boarding, campus, busId;
    private readonly Dictionary<int, string> userNames = [];
    private readonly string password = Convert.ToHexString(RandomNumberGenerator.GetBytes(20)) + "!x2A";
    private WebApplicationFactory<Program> factory = null!;
    private NpgsqlConnection connection = null!;

    public async Task InitializeAsync()
    {
        var config = new NpgsqlConnectionStringBuilder(Environment.GetEnvironmentVariable("MASAR_TEST_CONNECTION"))
        {
            Pooling = false, SearchPath = schema
        };
        connection = new NpgsqlConnection(config.ConnectionString);
        await connection.OpenAsync();
        await new NpgsqlCommand($"CREATE SCHEMA {schema}", connection).ExecuteNonQueryAsync();
        factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
            builder.UseSetting("ConnectionStrings:DefaultConnection", config.ConnectionString)
                .UseSetting("Jwt:SigningKey", Convert.ToBase64String(RandomNumberGenerator.GetBytes(32)))
                .UseSetting("MockPayment:Decline", "false")
                .ConfigureServices(s => s.AddSingleton<TimeProvider>(clock))
                .ConfigureServices(s => s.AddDataProtection().UseEphemeralDataProtectionProvider()));
        await using var scope = factory.Services.CreateAsyncScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        await db.Database.MigrateAsync();
        Assert.False(db.Database.HasPendingModelChanges());

        var university = new University { Name = "University" };
        var city = new City { Name = "Village" };
        db.AddRange(university, city);
        await db.SaveChangesAsync();
        var route = new Route { Name = "Campus Express", UniversityId = university.Id, Direction = Direction.Outbound };
        db.Routes.Add(route);
        var users = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser<int>>>();
        var roles = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<int>>>();
        Assert.True((await roles.CreateAsync(new IdentityRole<int>("Admin"))).Succeeded);
        foreach (var role in new[] { MasarRoles.BusOwner, MasarRoles.BusStaff })
            Assert.True((await roles.CreateAsync(new IdentityRole<int>(role))).Succeeded);
        async Task<int> CreateUser(string name, bool admin = false)
        {
            var user = new IdentityUser<int> { UserName = name };
            // A new shadow bool starts as false even though the database default is true.
            db.Entry(user).Property<bool>("IsActive").CurrentValue = true;
            Assert.True((await users.CreateAsync(user, password)).Succeeded);
            Assert.True(user.Id > 0);
            if (admin)
                Assert.True((await users.AddToRolesAsync(user, [MasarRoles.Admin, MasarRoles.BusOwner])).Succeeded);
            userNames.Add(user.Id, name);
            return user.Id;
        }
        owner = await CreateUser("owner", admin: true);
        alice = await CreateUser("alice");
        bob = await CreateUser("bob");
        foreach (var id in new[] { alice, bob })
            db.Students.Add(new Student { FullName = id == alice ? "Alice Saleh" : "Bob Ali", UserId = id, UniversityId = university.Id });

        var bus = new Bus { Name = "Bus One", OwnerId = owner, PlateNumber = "ABC", Capacity = 2 };
        db.Buses.Add(bus);
        var stops = Enumerable.Range(0, 6).Select(i => new Stop
        {
            Name = $"Stop {i}", CityId = city.Id, UniversityId = i == 5 ? university.Id : null
        }).ToArray();
        db.Stops.AddRange(stops);
        await db.SaveChangesAsync();
        busId = bus.Id;

        var routeStops = stops.Select((stop, i) => new RouteStop
        {
            RouteId = route.Id, StopId = stop.Id, StopOrder = i, ArrivalOffsetMinutes = i * 2
        }).ToArray();
        db.RouteStops.AddRange(routeStops);
        var trips = new[] { 1, 2, 2 }.Select((capacity, index) => new Trip
        {
            BusId = busId, RouteId = route.Id, Capacity = capacity,
            Fare = 7.50m, DepartureAt = clock.Now.AddHours(3 + index),
            ArrivalAt = clock.Now.AddHours(3 + index).AddMinutes(30)
        }).ToArray();
        db.Trips.AddRange(trips);
        await db.SaveChangesAsync();
        boarding = routeStops[1].Id;
        campus = routeStops[5].Id;
        (first, second, third) = (trips[0].Id, trips[1].Id, trips[2].Id);

        db.TripStaff.AddRange(trips.Select(trip => new TripStaff { UserId = owner, TripId = trip.Id }));
        await db.SaveChangesAsync();
    }

    public async Task DisposeAsync()
    {
        if (factory != null)
            await factory.DisposeAsync();
        if (connection?.State == System.Data.ConnectionState.Open)
        {
            await new NpgsqlCommand($"DROP SCHEMA {schema} CASCADE", connection).ExecuteNonQueryAsync();
            await connection.DisposeAsync();
        }
    }

    private async Task<T> Run<TService, T>(Func<TService, Task<T>> operation) where TService : notnull
    {
        await using var scope = factory.Services.CreateAsyncScope();
        return await operation(scope.ServiceProvider.GetRequiredService<TService>());
    }

    private BookingRequest Request(int trip) => new(trip, boarding, campus);

    private Task<BookingView> Reserve(int user, int trip) =>
        Run<TicketService, BookingView>(s => s.Reserve(user, Request(trip), default));

    private Task<TicketView> Pay(int user, int bookingId, string key) =>
        Run<TicketService, TicketView>(s => s.Pay(user, bookingId, new(key), default));

    private async Task<TicketView> Buy(int user, int trip, string key) =>
        await Pay(user, (await Reserve(user, trip)).Id, key);

    private Task<TicketView> Cancel(int id) => Run<TicketService, TicketView>(s => s.Cancel(alice, id, default));

    private Task<ScanView> Scan(int tripId, string qr) =>
        Run<TripOperations, ScanView>(s => s.Scan(owner, tripId, new ScanRequest(qr), default));

    private static async Task<string> Outcome(Task operation)
    {
        try
        {
            await operation;
            return "Success";
        }
        catch (RuleException error)
        {
            return error.Message;
        }
    }

    [PostgresFact]
    public async Task LastSeatAndIdempotencyAreSerialized()
    {
        var results = await Task.WhenAll(Outcome(Reserve(alice, first)), Outcome(Reserve(bob, first)));
        Assert.Contains("Success", results);
        Assert.Contains("SoldOut", results);
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Bookings.CountAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Tickets.CountAsync()));
        var hold = await Reserve(alice, second);
        var retries = await Task.WhenAll(Pay(alice, hold.Id, "retry"), Pay(alice, hold.Id, "retry"));
        Assert.Equal(retries[0].IssuedAt.Ticks, retries[1].IssuedAt.Ticks);
        Assert.True(retries[0] == retries[1]);
        Assert.Equal("BookingClosed", await Outcome(Pay(alice, hold.Id, "new")));
        Assert.Equal("IdempotencyKeyReused", await Outcome(Buy(alice, third, "retry")));
        Assert.Equal("TicketAlreadyExists", await Outcome(Reserve(alice, second)));
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Tickets.CountAsync()));
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Payments.CountAsync()));
    }

    [PostgresFact]
    public async Task ConcurrentStudentCancellationsReleaseOneSeatAndQueueOneRefund()
    {
        var ticket = await Buy(alice, first, "paid");
        var cancellations = await Task.WhenAll(Outcome(Cancel(ticket.Id)), Outcome(Cancel(ticket.Id)));
        Assert.Contains("Success", cancellations);
        Assert.Contains("TicketNotCancellable", cancellations);
        Assert.Equal(ScanResult.Cancelled, (await Scan(first, ticket.QrToken!)).Result);
        var refund = await Run<AppDbContext, Refund>(db => db.Refunds.SingleAsync());
        Assert.Equal(RefundStatus.Pending, refund.Status);
        Assert.Equal(ticket.PaymentId, refund.PaymentId);
        Assert.Equal(ticket.Fare, refund.Amount);
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.WalletTransactions.CountAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Trips.Where(t => t.Id == first).Select(t => t.OccupiedSeats).SingleAsync()));
    }

    [PostgresFact]
    public async Task CancellationBoundaryUsesDepartureAndQueuesExactlyOnce()
    {
        var ticket = await Buy(alice, first, "boundary");
        var late = await Buy(alice, second, "late");
        clock.Now = ticket.IssuedAt.AddHours(1);
        Assert.Equal("Success", await Outcome(Cancel(ticket.Id)));
        clock.Now = clock.Now.AddHours(1).AddMilliseconds(1);
        Assert.Equal("CancellationClosed", await Outcome(Cancel(late.Id)));
        Assert.Equal("TicketNotCancellable", await Outcome(Cancel(ticket.Id)));
        Assert.Equal(ticket.Fare, await Run<AppDbContext, decimal>(db => db.Refunds.Select(e => e.Amount).SingleAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Trips.Where(t => t.Id == first).Select(t => t.OccupiedSeats).SingleAsync()));
    }

    [PostgresFact]
    public async Task ScanChecksPaymentAndOperationalStateInsideWindow()
    {
        var paid = await Buy(alice, first, "paid");
        var unpaid = await Buy(alice, second, "unpaid");
        var completed = await Buy(alice, third, "completed");
        await Run<AppDbContext, int>(async db =>
        {
            (await db.Trips.SingleAsync(t => t.Id == first)).Status = TripStatus.InProgress;
            (await db.Trips.SingleAsync(t => t.Id == third)).Status = TripStatus.Completed;
            var payment = await db.Payments.SingleAsync(p => p.Id == unpaid.PaymentId);
            payment.Status = PaymentStatus.Failed;
            payment.FailureCode = "Declined";
            return await db.SaveChangesAsync();
        });
        clock.Now = clock.Now.AddHours(3);
        Assert.Equal(ScanResult.Valid, (await Scan(first, paid.QrToken!)).Result);
        clock.Now = clock.Now.AddHours(1);
        Assert.Equal(ScanResult.Invalid, (await Scan(second, unpaid.QrToken!)).Result);
        clock.Now = clock.Now.AddHours(1);
        Assert.Equal(ScanResult.Invalid, (await Scan(third, completed.QrToken!)).Result);
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Tickets.CountAsync(t => t.Status == TicketStatus.Used)));
    }

    [PostgresFact]
    public async Task CancellationAndScanHaveOnlyOneWinner()
    {
        // Deliberately overlap the two windows so either request can win under the trip lock.
        await Run<AdministrationService, SystemSettingsView>(s => s.UpdateSettings(owner, new(60, 30, 10, 60, 30), default));
        var ticket = await Buy(alice, first, "race");
        clock.Now = clock.Now.AddHours(2);
        var scan = Scan(first, ticket.QrToken!);
        var cancellation = Outcome(Cancel(ticket.Id));
        await Task.WhenAll(scan, cancellation);
        var cancelled = await cancellation == "Success";
        Assert.Equal(cancelled ? ScanResult.Cancelled : ScanResult.Valid, (await scan).Result);
        Assert.Equal(cancelled ? 1 : 0, await Run<AppDbContext, int>(db => db.Refunds.CountAsync()));
        Assert.Equal(cancelled ? 0 : 1, await Run<AppDbContext, int>(db => db.Trips.Where(t => t.Id == first)
            .Select(t => t.OccupiedSeats).SingleAsync()));
    }

    [PostgresFact]
    public async Task ConcurrentScansAndServiceCancellationPreserveUsedTicket()
    {
        var used = await Buy(alice, second, "one");
        var issued = await Buy(bob, second, "two");
        clock.Now = clock.Now.AddHours(3);
        var wrong = await Scan(first, used.QrToken!);
        Assert.Equal(ScanResult.WrongTrip, wrong.Result);
        Assert.Null(wrong.Ticket);
        Assert.Equal(ScanResult.Invalid, (await Scan(first, "unknown")).Result);
        var scans = await Task.WhenAll(Scan(second, used.QrToken!), Scan(second, used.QrToken!));
        Assert.Contains(scans, s => s.Result == ScanResult.Valid);
        Assert.Contains(scans, s => s.Result == ScanResult.AlreadyUsed);
        Assert.Equal("TicketNotCancellable", await Outcome(Cancel(used.Id)));

        async Task<bool> CancelTrip(TicketService service)
        {
            await service.CancelTrip(owner, second, new CancelTripRequest("Breakdown"), default);
            return true;
        }
        await Task.WhenAll(Run<TicketService, bool>(CancelTrip), Run<TicketService, bool>(CancelTrip));
        Assert.Equal(ScanResult.Cancelled, (await Scan(second, issued.QrToken!)).Result);
        Assert.Equal("SalesClosed", await Outcome(Buy(bob, second, "new")));
        Assert.Equal(5, await Run<AppDbContext, int>(db => db.TicketScans.CountAsync()));
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Tickets.CountAsync(t => t.Status == TicketStatus.Used)));
        Assert.Equal(7.50m, await Run<AppDbContext, decimal>(db => db.Refunds.Select(t => t.Amount).SingleAsync()));
    }

    [PostgresFact]
    public async Task ManifestIncludesEmptyTerminalsAndExcludesCancelledPassengers()
    {
        var ticket = await Buy(alice, second, "one");
        await Buy(bob, second, "two");
        await Cancel(ticket.Id);
        var stops = await Run<TripOperations, List<ManifestStop>>(s => s.Manifest(owner, second, default));
        Assert.Equal(Enumerable.Range(0, 6), stops.Select(s => s.StopOrder));
        Assert.True(stops[0].ShouldStop);
        Assert.True(stops[1].ShouldStop);
        Assert.False(stops[2].ShouldStop);
        Assert.True(stops[^1].ShouldStop);
        Assert.Equal(1, stops[1].BoardingPassengerCount);
        Assert.Equal(1, stops[^1].AlightingPassengerCount);
        Assert.Equal(TimeSpan.FromMinutes(2), stops[1].ExpectedArrivalAt - stops[0].ExpectedArrivalAt);
    }
}
