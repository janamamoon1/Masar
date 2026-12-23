using System.Data.Common;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Xunit;

namespace Masar.IntegrationTests;

// Compile the real Npgsql projections without opening a network connection.
public sealed class SchedulingQueryTests
{
    private sealed class QueryCompiledException : Exception;

    private sealed class StopBeforeConnect : DbConnectionInterceptor
    {
        public override ValueTask<InterceptionResult> ConnectionOpeningAsync(DbConnection connection,
            ConnectionEventData eventData, InterceptionResult result, CancellationToken cancellationToken = default) =>
            throw new QueryCompiledException();
    }

    private static AppDbContext OpenContext() => new(new DbContextOptionsBuilder<AppDbContext>()
        .UseNpgsql("Host=example.invalid;Database=query_translation")
        .AddInterceptors(new StopBeforeConnect()).Options);

    [Fact]
    public async Task DiscoveryAndRouteProjectionsCompileForPostgres()
    {
        await using var db = OpenContext();
        var routes = new RouteService(db, TimeProvider.System);
        var trips = new TripSchedulingService(db, routes, TimeProvider.System);
        await Assert.ThrowsAsync<QueryCompiledException>(() => routes.List(true, 1, Direction.Outbound, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => routes.Details(1, true, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => trips.List(true, 1, 1, Direction.Return,
            new DateOnly(2026, 10, 24), null, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => trips.Details(1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => trips.Stops(1, default));
        Assert.False(db.Database.HasPendingModelChanges());
    }

    [Fact]
    public async Task InvalidRequestsAreRejectedBeforeDatabaseAccess()
    {
        await using var db = OpenContext();
        var routes = new RouteService(db, TimeProvider.System);
        var trips = new TripSchedulingService(db, routes, TimeProvider.System);
        var now = DateTimeOffset.UtcNow;
        var route = new RouteRequest("Route", 1, Direction.Outbound, [new(1, 0, 0), new(2, 1, 1)]);
        Assert.Equal("InvalidRouteStops", (await Assert.ThrowsAsync<RuleException>(() =>
            routes.Save(1, null, route with { Stops = [new(1, 0, 0), new(1, 1, 2)] }, default))).Message);
        Assert.Equal("InvalidArrivalOffsets", (await Assert.ThrowsAsync<RuleException>(() =>
            routes.Save(1, null, route with { Stops = [new(1, 0, 2), new(2, 1, 1)] }, default))).Message);
        var schedule = new ScheduleTripRequest(1, 1, now.AddHours(1), now.AddHours(2), 3.123m);
        Assert.Equal("InvalidTripSchedule", (await Assert.ThrowsAsync<RuleException>(() => trips.Save(1, null, schedule, default))).Message);
        Assert.Equal("InvalidTripSchedule", (await Assert.ThrowsAsync<RuleException>(() =>
            trips.Save(1, null, schedule with { Fare = 5m, ArrivalAt = schedule.DepartureAt }, default))).Message);
        await Assert.ThrowsAsync<RuleException>(() => routes.List(false, null, null, 0, 20, default));
    }
}
