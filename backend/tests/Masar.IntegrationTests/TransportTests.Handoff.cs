using System.Net;
using System.Net.Http.Json;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Masar.IntegrationTests;

public sealed partial class TransportTests
{
    [PostgresFact]
    public async Task LiveHoldCanBeRecoveredAndPaidAfterSalesPolicyTightens()
    {
        var hold = await Reserve(alice, first);
        await Run<AdministrationService, SystemSettingsView>(s =>
            s.UpdateSettings(owner, new(120, 200, 10, 60, 30), default));
        Assert.Equal("SalesClosed", await Outcome(Reserve(bob, first)));
        Assert.Equal(hold, await Reserve(alice, first));
        var ticket = await Pay(alice, hold.Id, "recover");
        Assert.Equal(hold.Fare, ticket.Fare);
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Bookings.CountAsync()));
    }

    [PostgresFact]
    public async Task TripCancellationDuringPaymentQueuesExactlyOneRefundAndReleasesSeats()
    {
        var hold = await Reserve(alice, second);
        await Reserve(bob, second);
        var provider = new DelayedMock();
        using var delayed = factory.WithWebHostBuilder(b => b.ConfigureServices(s =>
            s.AddSingleton<IPaymentProvider>(provider)));
        await using var scope = delayed.Services.CreateAsyncScope();
        var payment = scope.ServiceProvider.GetRequiredService<TicketService>()
            .Pay(alice, hold.Id, new("pay-then-cancel"), default);
        await provider.Started.Task.WaitAsync(TimeSpan.FromSeconds(30));
        var cancel = Run<TicketService, bool>(async service =>
        {
            await service.CancelTrip(owner, second, new("Unavailable"), default);
            return true;
        });
        provider.Finish.SetResult();
        var paid = await payment;
        await cancel;
        var trip = await Run<TripSchedulingService, TripView>(s => s.Details(second, default));
        Assert.Equal((TripStatus.Cancelled, 0, 0, trip.Capacity, false),
            (trip.Status, trip.OccupiedSeats, trip.ReservedSeats, trip.AvailableSeats, trip.IsBookable));
        var refund = await Run<AppDbContext, Refund>(db => db.Refunds.SingleAsync());
        Assert.Equal((paid.PaymentId, RefundStatus.Pending, paid.Fare), (refund.PaymentId, refund.Status, refund.Amount));
        Assert.Equal(TicketStatus.Cancelled, (await Pay(alice, hold.Id, "pay-then-cancel")).Status);
    }

    [PostgresFact]
    public async Task ReassignedTripRetainsExpiredBookingStopsAndReturnsConflictOnRouteEdit()
    {
        using var admin = await Login(owner);
        var request = await ValidRoute();
        var route = await ReadCreated<RouteView>(await admin.PostAsJsonAsync("admin/routes", request, Json));
        var schedule = await ValidSchedule();
        var trip = await ReadCreated<TripView>(await admin.PostAsJsonAsync("admin/trips", schedule with { RouteId = route.Id }, Json));
        var hold = await Run<TicketService, BookingView>(s => s.Reserve(alice,
            new(trip.Id, route.Stops[0].RouteStopId, route.Stops[^1].RouteStopId), default));
        clock.Now = hold.ExpiresAt;
        (await admin.PutAsJsonAsync($"admin/trips/{trip.Id}", schedule, Json)).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PutAsJsonAsync($"admin/routes/{route.Id}", request, Json)).StatusCode);
        Assert.Equal(hold.BoardingRouteStopId, await Run<AppDbContext, int>(db =>
            db.Bookings.Select(b => b.BoardingRouteStopId).SingleAsync()));
    }

    [PostgresFact]
    public async Task PostgresTextInputsRejectEmbeddedNullBeforeSaving()
    {
        using var admin = await Login(owner);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/buses",
            new BusRequest(owner, "BAD\0PLATE", 3))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync($"admin/trips/{first}/cancel",
            new CancelTripRequest("Bad\0reason"))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("auth/login",
            new { userName = "bad\0name", password })).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.GetAsync("admin/users?search=a%00b")).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.GetAsync("admin/audit-logs?action=a%00b")).StatusCode);
        Assert.Equal(TripStatus.Scheduled, await Run<AppDbContext, TripStatus>(db =>
            db.Trips.Where(t => t.Id == first).Select(t => t.Status).SingleAsync()));
    }

    [PostgresFact]
    public async Task DemoRequiresOptInAndCanSimulateBothFinancialActionsWithoutPublicDocs()
    {
        var hold = await Reserve(alice, first);
        foreach (var enabled in new[] { false, true })
        {
            using var demo = factory.WithWebHostBuilder(b =>
                b.UseEnvironment("Demo").UseSetting("MockPayment:Enabled", enabled.ToString()));
            using var client = demo.CreateClient();
            Assert.Equal(HttpStatusCode.NotFound, (await client.GetAsync("/openapi/v1.json")).StatusCode);
            await using var scope = demo.Services.CreateAsyncScope();
            var tickets = scope.ServiceProvider.GetRequiredService<TicketService>();
            if (!enabled)
            {
                Assert.Equal("FinancialSimulationDisabled", await Outcome(tickets.Pay(alice, hold.Id, new("demo"), default)));
                continue;
            }
            var issued = await tickets.Pay(alice, hold.Id, new("demo"), default);
            await Cancel(issued.Id);
            await using var next = demo.Services.CreateAsyncScope();
            var id = await Run<AppDbContext, int>(db => db.Refunds.Select(r => r.Id).SingleAsync());
            var refund = await next.ServiceProvider.GetRequiredService<AdministrationService>().MockRefund(owner, id, default);
            Assert.Equal(RefundStatus.Refunded, refund.Status);
        }
    }
}
