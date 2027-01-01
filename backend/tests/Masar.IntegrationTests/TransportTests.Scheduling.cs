using System.Net;
using System.Net.Http.Json;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Xunit;

namespace Masar.IntegrationTests;

public sealed partial class TransportTests
{
    private async Task<RouteRequest> ValidRoute()
    {
        return await Run<AppDbContext, RouteRequest>(async db =>
        {
            var original = await db.Routes.SingleAsync();
            var stops = await db.RouteStops.Where(s => s.RouteId == original.Id).OrderBy(s => s.StopOrder)
                .Select(s => new RouteStopRequest(s.StopId, s.StopOrder, s.ArrivalOffsetMinutes)).ToArrayAsync();
            return new RouteRequest("New route", original.UniversityId, Direction.Outbound, stops);
        });
    }

    private async Task<ScheduleTripRequest> ValidSchedule()
    {
        var routeId = await Run<AppDbContext, int>(db => db.Trips.Where(t => t.Id == first).Select(t => t.RouteId).SingleAsync());
        return new ScheduleTripRequest(routeId, busId, clock.Now.AddDays(1), clock.Now.AddDays(1).AddHours(1), 8.25m);
    }

    private static async Task<T> ReadCreated<T>(HttpResponseMessage response)
    {
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        Assert.NotNull(response.Headers.Location);
        return (await response.Content.ReadFromJsonAsync<T>(Json))!;
    }

    [PostgresFact]
    public async Task RoutesCreateValidateReorderAndDeactivate()
    {
        using var admin = await Login(owner);
        using var student = await Login(alice);
        var request = await ValidRoute();
        var path = "admin/routes";
        foreach (var invalid in new[]
        {
            request with { Stops = [request.Stops[0]] },
            request with { Stops = [request.Stops[0], request.Stops[0] with { StopOrder = 1 }] },
            request with { Stops = [request.Stops[0], request.Stops[^1] with { StopOrder = 0 }] },
            request with { Stops = [request.Stops[0] with { ArrivalOffsetMinutes = -1 }, request.Stops[^1]] },
            request with { Stops = [request.Stops[0] with { ArrivalOffsetMinutes = 100 }, request.Stops[^1]] },
            request with { Stops = [request.Stops[0] with { StopId = int.MaxValue }, request.Stops[^1]] },
            request with { Stops = [request.Stops[^1] with { StopOrder = 0 }, request.Stops[0] with { StopOrder = 1, ArrivalOffsetMinutes = 15 }] },
            request with { Direction = Direction.Return },
            request with { UniversityId = int.MaxValue }
        })
            Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync(path, invalid, Json)).StatusCode);
        var route = await ReadCreated<RouteView>(await admin.PostAsJsonAsync(path, request, Json));
        Assert.Equal(request.Stops.Select(s => s.StopId), route.Stops.Select(s => s.StopId));
        Assert.True(route.Stops[0].CanBoard);
        Assert.False(route.Stops[0].CanAlight);
        Assert.True(route.Stops[^1].CanAlight);
        Assert.False(route.Stops[^1].CanBoard);
        var reversed = request.Stops.Reverse().Select((s, i) => s with { StopOrder = i, ArrivalOffsetMinutes = i * 3 }).ToArray();
        var update = await admin.PutAsJsonAsync($"{path}/{route.Id}", request with { Direction = Direction.Return, Stops = reversed }, Json);
        update.EnsureSuccessStatusCode();
        var returned = (await update.Content.ReadFromJsonAsync<RouteView>(Json))!;
        Assert.Equal(Direction.Return, returned.Direction);
        Assert.Equal(reversed.Select(s => s.StopId), returned.Stops.Select(s => s.StopId));
        Assert.True(returned.Stops[0].CanBoard);
        Assert.True(returned.Stops[^1].CanAlight);
        (await admin.PutAsJsonAsync($"{path}/{route.Id}/activation", new RouteActivationRequest(false))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.NotFound, (await student.GetAsync($"routes/{route.Id}")).StatusCode);
        (await admin.PutAsJsonAsync($"{path}/{route.Id}/activation", new RouteActivationRequest(true))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.OK, (await student.GetAsync($"routes/{route.Id}")).StatusCode);
        (await admin.DeleteAsync($"admin/stops/{request.Stops[0].StopId}")).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync(path, request, Json)).StatusCode);
    }

    [PostgresFact]
    public async Task RouteAndTripHistoryCannotBeRewritten()
    {
        using var admin = await Login(owner);
        var ticket = await Buy(alice, first, "history");
        var route = await ValidRoute();
        var trip = (await admin.GetFromJsonAsync<TripView>($"admin/trips/{first}", Json))!;
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PutAsJsonAsync($"admin/routes/{trip.RouteId}", route, Json)).StatusCode);
        var update = new ScheduleTripRequest(trip.RouteId, trip.BusId, trip.DepartureAt, trip.ArrivalAt!.Value, trip.Fare + 1, trip.Capacity);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PutAsJsonAsync($"admin/trips/{first}", update, Json)).StatusCode);
        Assert.Equal(ticket.Fare, (await admin.GetFromJsonAsync<TripView>($"admin/trips/{first}", Json))!.Fare);
        (await admin.PutAsJsonAsync($"admin/routes/{trip.RouteId}/activation", new RouteActivationRequest(false))).EnsureSuccessStatusCode();
        Assert.Equal("SalesClosed", await Outcome(Buy(bob, second, "inactive-route")));
        Assert.Equal(ticket.Id, await Run<AppDbContext, int>(db => db.Tickets.Select(t => t.Id).SingleAsync()));
    }

    [PostgresFact]
    public async Task ScheduleValidationAndSnapshots()
    {
        using var admin = await Login(owner);
        var request = await ValidSchedule();
        foreach (var invalid in new[]
        {
            request with { DepartureAt = clock.Now }, request with { ArrivalAt = request.DepartureAt },
            request with { ArrivalAt = request.DepartureAt.AddMinutes(1) }, request with { Fare = 0 },
            request with { Fare = 1.001m }, request with { Capacity = 3 }, request with { Capacity = 0 }
        })
            Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/trips", invalid, Json)).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await admin.PostAsJsonAsync("admin/trips", request with { BusId = int.MaxValue }, Json)).StatusCode);
        var inactive = await ReadCreated<Bus>(await admin.PostAsJsonAsync("admin/buses", new BusRequest(owner, "ZZZ", 5, false)));
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/trips", request with { BusId = inactive.Id }, Json)).StatusCode);
        var trip = await ReadCreated<TripView>(await admin.PostAsJsonAsync("admin/trips", request, Json));
        Assert.Equal(2, trip.Capacity);
        Assert.Equal(request.Fare, trip.Fare);
        Assert.Equal(0, trip.OccupiedSeats);
        Assert.Equal(2, trip.AvailableSeats);
        Assert.Equal(request.ArrivalAt, trip.ArrivalAt);
        (await admin.PutAsJsonAsync($"admin/buses/{busId}", new BusRequest(owner, "ABC", 5, true))).EnsureSuccessStatusCode();
        Assert.Equal(2, (await admin.GetFromJsonAsync<TripView>($"admin/trips/{trip.Id}", Json))!.Capacity);
        var updated = request with { DepartureAt = request.DepartureAt.AddHours(2), ArrivalAt = request.ArrivalAt.AddHours(2), Fare = 9m, Capacity = 3 };
        var response = await admin.PutAsJsonAsync($"admin/trips/{trip.Id}", updated, Json);
        response.EnsureSuccessStatusCode();
        Assert.Equal(3, (await response.Content.ReadFromJsonAsync<TripView>(Json))!.Capacity);
    }

    [PostgresFact]
    public async Task ConcurrentSchedulingForOneBusAllowsOnlyOneOverlapWinner()
    {
        using var admin = await Login(owner);
        var request = await ValidSchedule();
        // Use distinct routes so the bus lock, not the route lock, arbitrates the race.
        var alternate = await ReadCreated<RouteView>(await admin.PostAsJsonAsync("admin/routes", await ValidRoute(), Json));
        var results = await Task.WhenAll(admin.PostAsJsonAsync("admin/trips", request, Json),
            admin.PostAsJsonAsync("admin/trips", request with { RouteId = alternate.Id }, Json));
        Assert.Single(results, r => r.StatusCode == HttpStatusCode.Created);
        Assert.Single(results, r => r.StatusCode == HttpStatusCode.Conflict);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync("admin/trips", request with
        { DepartureAt = request.DepartureAt.AddMinutes(5), ArrivalAt = request.ArrivalAt.AddMinutes(5) }, Json)).StatusCode);
        Assert.Equal(HttpStatusCode.Created, (await admin.PostAsJsonAsync("admin/trips", request with
        { DepartureAt = request.ArrivalAt, ArrivalAt = request.ArrivalAt.AddHours(1) }, Json)).StatusCode);
    }

    [PostgresFact]
    public async Task LifecycleIsSerializedAndCompletionDoesNotRefund()
    {
        using var admin = await Login(owner);
        using var student = await Login(alice);
        var issued = await Buy(alice, first, "complete");
        Assert.Equal(HttpStatusCode.Forbidden, (await student.PostAsync($"admin/trips/{first}/start", null)).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsync($"admin/trips/{first}/complete", null)).StatusCode);
        var race = await Task.WhenAll(admin.PostAsync($"admin/trips/{first}/start", null), admin.PostAsync($"admin/trips/{first}/start", null));
        Assert.Single(race, r => r.StatusCode == HttpStatusCode.OK);
        Assert.Single(race, r => r.StatusCode == HttpStatusCode.Conflict);
        Assert.Equal("SalesClosed", await Outcome(Buy(bob, first, "started")));
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync($"admin/trips/{first}/cancel", new CancelTripRequest("test"))).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await admin.PostAsync($"admin/trips/{first}/complete", null)).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsync($"admin/trips/{first}/start", null)).StatusCode);
        Assert.Equal(ScanResult.Invalid, (await Scan(first, issued.QrToken!)).Result);
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.WalletTransactions.CountAsync()));
        Assert.Equal(PaymentStatus.Succeeded, await Run<AppDbContext, PaymentStatus>(db => db.Payments.Select(p => p.Status).SingleAsync()));
        (await admin.PostAsJsonAsync($"admin/trips/{second}/cancel", new CancelTripRequest("cancelled"))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsync($"admin/trips/{second}/start", null)).StatusCode);
    }

    [PostgresFact]
    public async Task StudentDiscoveryFiltersDatesAvailabilityAndStops()
    {
        using var student = await Login(alice);
        using var admin = await Login(owner);
        var seed = await ValidSchedule();
        // Hebron is UTC+2 in January: 22:30 UTC belongs to the following local date.
        var utc = new DateTimeOffset(clock.Now.Year + 1, 1, 10, 22, 30, 0, TimeSpan.Zero);
        var request = seed with { DepartureAt = utc, ArrivalAt = utc.AddHours(1), Capacity = 1 };
        var trip = await ReadCreated<TripView>(await admin.PostAsJsonAsync("admin/trips", request, Json));
        var localDate = utc.AddDays(1).ToString("yyyy-MM-dd");
        var filter = $"trips?routeId={trip.RouteId}&universityId={trip.UniversityId}&direction=Outbound&travelDate={localDate}";
        Assert.Contains((await student.GetFromJsonAsync<Page<TripView>>(filter, Json))!.Items, t => t.Id == trip.Id);
        Assert.DoesNotContain((await student.GetFromJsonAsync<Page<TripView>>($"trips?travelDate={utc:yyyy-MM-dd}", Json))!.Items, t => t.Id == trip.Id);
        var firstPage = (await student.GetFromJsonAsync<Page<TripView>>("trips?pageSize=1", Json))!;
        Assert.Single(firstPage.Items);
        Assert.True(firstPage.HasMore);
        var stops = (await student.GetFromJsonAsync<List<TripStopView>>($"trips/{trip.Id}/stops", Json))!;
        Assert.Equal(boarding, stops[1].RouteStopId);
        Assert.Equal(campus, stops[^1].RouteStopId);
        Assert.Equal(utc.AddMinutes(stops[^1].ArrivalOffsetMinutes), stops[^1].ExpectedArrivalAt);
        await Buy(alice, trip.Id, "full");
        var detail = (await student.GetFromJsonAsync<TripView>($"trips/{trip.Id}", Json))!;
        Assert.Equal(0, detail.AvailableSeats);
        Assert.False(detail.IsBookable);
        Assert.DoesNotContain((await student.GetFromJsonAsync<Page<TripView>>(filter, Json))!.Items, t => t.Id == trip.Id);
        Assert.Equal(HttpStatusCode.Forbidden, (await admin.GetAsync("trips")).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.GetAsync("admin/routes")).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.PostAsJsonAsync("admin/trips", request, Json)).StatusCode);
    }

    [PostgresFact]
    public async Task PurchaseAndScheduleUpdateAgreeOnFareAcrossRace()
    {
        using var admin = await Login(owner);
        var trip = (await admin.GetFromJsonAsync<TripView>($"admin/trips/{first}", Json))!;
        var request = new ScheduleTripRequest(trip.RouteId, trip.BusId, trip.DepartureAt,
            trip.ArrivalAt!.Value, trip.Fare + 2, trip.Capacity);
        var purchase = Buy(alice, first, "fare-race");
        var edit = admin.PutAsJsonAsync($"admin/trips/{first}", request, Json);
        await Task.WhenAll(purchase, edit);
        var editResult = await edit;
        var purchaseResult = await purchase;
        Assert.Contains(editResult.StatusCode, new[] { HttpStatusCode.OK, HttpStatusCode.Conflict });
        Assert.Equal(editResult.StatusCode == HttpStatusCode.OK ? request.Fare : trip.Fare, purchaseResult.Fare);
        Assert.Equal(purchaseResult.Fare, (await admin.GetFromJsonAsync<TripView>($"admin/trips/{first}", Json))!.Fare);
    }

    [PostgresFact]
    public async Task SchedulingMigrationPreservesLegacyRowsAndDoesNotInventArrival()
    {
        await Run<AppDbContext, bool>(async db =>
        {
            var ids = await db.Trips.OrderBy(t => t.Id).Select(t => t.Id).ToArrayAsync();
            var migrator = db.Database.GetService<IMigrator>();
            await migrator.MigrateAsync("20261223143104_TransportationCatalog");
            await migrator.MigrateAsync();
            Assert.Equal(ids, await db.Trips.Where(t => t.ArrivalAt == null).OrderBy(t => t.Id).Select(t => t.Id).ToArrayAsync());
            Assert.True(await db.Routes.AllAsync(r => r.IsActive));
            Assert.False(db.Database.HasPendingModelChanges());
            return true;
        });
        using var admin = await Login(owner);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync("admin/trips", await ValidSchedule(), Json)).StatusCode);
    }

    [PostgresFact]
    public async Task StudentCanDiscoverAndBuyTripsToAnotherUniversity()
    {
        using var student = await Login(alice);
        using var admin = await Login(owner);
        var request = await ValidRoute();
        var city = await Run<AppDbContext, int>(db => db.Cities.Select(c => c.Id).SingleAsync());
        var university = await Create<UniversityView>(admin, "admin/universities", new CatalogNameRequest("Other university"));
        var stop = await Create<StopView>(admin, "admin/stops", new StopRequest("Other campus", city, university.Id));
        var route = await ReadCreated<RouteView>(await admin.PostAsJsonAsync("admin/routes", request with
        {
            UniversityId = university.Id,
            Stops = [request.Stops[0], new RouteStopRequest(stop.Id, 1, 20)]
        }, Json));
        var schedule = (await ValidSchedule()) with { RouteId = route.Id };
        var trip = await ReadCreated<TripView>(await admin.PostAsJsonAsync("admin/trips", schedule, Json));
        Assert.Equal(route.Id, Assert.Single((await student.GetFromJsonAsync<Page<RouteSummary>>($"routes?universityId={university.Id}", Json))!.Items).Id);
        Assert.Equal(trip.Id, Assert.Single((await student.GetFromJsonAsync<Page<TripView>>($"trips?universityId={university.Id}", Json))!.Items).Id);
        using var reservation = await student.PostAsJsonAsync("bookings", new BookingRequest(trip.Id,
            route.Stops[0].RouteStopId, route.Stops[1].RouteStopId), Json);
        reservation.EnsureSuccessStatusCode();
        var hold = (await reservation.Content.ReadFromJsonAsync<BookingView>(Json))!;
        var purchase = await student.PostAsJsonAsync($"bookings/{hold.Id}/pay", new PaymentRequest("other-university"), Json);
        purchase.EnsureSuccessStatusCode();
    }
}
