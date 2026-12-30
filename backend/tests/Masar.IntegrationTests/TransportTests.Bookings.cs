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
    public async Task HoldsExpireAtTenMinutesWithoutCleanupOrTicketCreation()
    {
        using var student = await Login(alice);
        var hold = await Reserve(alice, first);
        Assert.Equal(clock.Now.AddMinutes(10), hold.ExpiresAt);
        clock.Now = hold.ExpiresAt.AddSeconds(-1);
        Assert.Equal(hold, await Reserve(alice, first));
        Assert.Equal("SoldOut", await Outcome(Reserve(bob, first)));
        var full = (await student.GetFromJsonAsync<TripView>($"trips/{first}", Json))!;
        Assert.Equal((0, 1, 0, false), (full.OccupiedSeats, full.ReservedSeats, full.AvailableSeats, full.IsBookable));
        Assert.DoesNotContain((await student.GetFromJsonAsync<Page<TripView>>("trips", Json))!.Items, v => v.Id == first);

        clock.Now = hold.ExpiresAt;
        var open = Assert.Single((await student.GetFromJsonAsync<Page<TripView>>("trips", Json))!.Items, v => v.Id == first);
        Assert.Equal((0, 0, 1, true), (open.OccupiedSeats, open.ReservedSeats, open.AvailableSeats, open.IsBookable));
        Assert.Equal("BookingExpired", await Outcome(Pay(alice, hold.Id, "late")));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Payments.CountAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Tickets.CountAsync()));
        await Buy(bob, first, "replacement");
    }

    [PostgresFact]
    public async Task SalesCloseThirtyMinutesBeforeDepartureForReservationsAndPayment()
    {
        clock.Now = clock.Now.AddMinutes(145);
        var hold = await Reserve(alice, first);
        Assert.Equal(clock.Now.AddMinutes(5), hold.ExpiresAt);
        clock.Now = hold.ExpiresAt;
        Assert.Equal("SalesClosed", await Outcome(Pay(alice, hold.Id, "late")));
        Assert.Equal("SalesClosed", await Outcome(Reserve(bob, first)));
        using var student = await Login(alice);
        Assert.False((await student.GetFromJsonAsync<TripView>($"trips/{first}", Json))!.IsBookable);
        Assert.DoesNotContain((await student.GetFromJsonAsync<Page<TripView>>("trips", Json))!.Items, v => v.Id == first);
    }

    private sealed class DelayedMock : IPaymentProvider
    {
        internal TaskCompletionSource<decimal> Started { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        internal TaskCompletionSource Finish { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public async Task<bool> Charge(decimal amount, CancellationToken ct)
        {
            Started.SetResult(amount);
            await Finish.Task.WaitAsync(TimeSpan.FromSeconds(30), ct);
            return true;
        }
    }

    [PostgresFact]
    public async Task ExpiryDuringPaymentAllowsOnlyTheReplacementToGetATicket()
    {
        var hold = await Reserve(alice, first);
        var provider = new DelayedMock();
        using var delayed = factory.WithWebHostBuilder(builder => builder.ConfigureServices(services =>
            services.AddSingleton<IPaymentProvider>(provider)));
        await using var scope = delayed.Services.CreateAsyncScope();
        var service = scope.ServiceProvider.GetRequiredService<TicketService>();
        var payment = Outcome(service.Pay(alice, hold.Id, new("race"), default));
        Assert.Equal(hold.Fare, await provider.Started.Task.WaitAsync(TimeSpan.FromSeconds(30)));
        clock.Now = hold.ExpiresAt;
        var replacement = Buy(bob, first, "replacement");
        provider.Finish.SetResult();
        Assert.Equal("BookingExpired", await payment);
        var ticket = await replacement;
        Assert.Equal("BookingExpired", await Outcome(Pay(alice, hold.Id, "race")));
        Assert.Equal(ticket.Id, await Run<AppDbContext, int>(db => db.Tickets.Select(t => t.Id).SingleAsync()));
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Payments.CountAsync(p => p.Status == PaymentStatus.Succeeded)));
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Payments.CountAsync(p => p.Status == PaymentStatus.Failed)));
    }

    [PostgresFact]
    public async Task DistinctPaymentKeysCannotDoubleChargeAndReplayDoesNotRestoreCancelledQr()
    {
        var hold = await Reserve(alice, first);
        var attempts = await Task.WhenAll(Outcome(Pay(alice, hold.Id, "a")), Outcome(Pay(alice, hold.Id, "b")));
        Assert.Contains("Success", attempts);
        Assert.Contains("BookingClosed", attempts);
        var payment = await Run<AppDbContext, Payment>(db => db.Payments.SingleAsync());
        var ticket = await Pay(alice, hold.Id, payment.IdempotencyKey);
        await Cancel(ticket.Id);
        await Buy(bob, first, "replacement");
        clock.Now = hold.ExpiresAt;
        var replay = await Pay(alice, hold.Id, payment.IdempotencyKey);
        Assert.Equal(ticket.Id, replay.Id);
        Assert.Equal(TicketStatus.Cancelled, replay.Status);
        Assert.Null(replay.QrToken);
    }

    [PostgresFact]
    public async Task TripCancellationReleasesHoldsAndQueuesOnlyPaidTickets()
    {
        var ticket = await Buy(alice, second, "paid");
        var hold = await Reserve(bob, second);
        using var admin = await Login(owner);
        for (var i = 0; i < 2; i++)
            (await admin.PostAsJsonAsync($"admin/trips/{second}/cancel", new CancelTripRequest("Breakdown"))).EnsureSuccessStatusCode();
        Assert.Equal("BookingClosed", await Outcome(Pay(bob, hold.Id, "closed")));
        Assert.Equal(clock.Now, await Run<AppDbContext, DateTimeOffset?>(db =>
            db.Bookings.Where(b => b.Id == hold.Id).Select(b => b.ReleasedAt).SingleAsync()));
        var trip = (await admin.GetFromJsonAsync<TripView>($"admin/trips/{second}", Json))!;
        Assert.Equal((TripStatus.Cancelled, 0, 0), (trip.Status, trip.OccupiedSeats, trip.ReservedSeats));
        var pending = Assert.Single((await admin.GetFromJsonAsync<Page<AdminRefundView>>("admin/refunds?status=Pending", Json))!.Items);
        Assert.Equal(ticket.PaymentId, pending.PaymentId);
        Assert.Equal(ticket.Id, pending.TicketNumber);
        Assert.Equal(ticket.Fare, pending.Amount);
        Assert.Equal(ticket.Fare, pending.TicketPrice);
        Assert.Equal("Alice Saleh", pending.StudentName);
        Assert.Null(pending.RefundedAt);
        Assert.Null(pending.ProcessedById);
        Assert.Equal(PaymentStatus.Succeeded, pending.PaymentStatus);
        (await admin.PostAsync($"admin/refunds/{pending.Id}/mock-refund", null)).EnsureSuccessStatusCode();
        Assert.Equal(TicketStatus.Cancelled, await Run<AppDbContext, TicketStatus>(db => db.Tickets.Select(t => t.Status).SingleAsync()));
    }

    [PostgresFact]
    public async Task OnlyAdminCanRefundStudentCancellationExactlyOnce()
    {
        using var admin = await Login(owner);
        using var student = await Login(alice);
        using var anonymous = PublicClient();
        var ticket = await Buy(alice, first, "paid");
        (await student.PostAsync($"tickets/{ticket.Id}/cancel", null)).EnsureSuccessStatusCode();
        var refund = await Run<AppDbContext, Refund>(db => db.Refunds.SingleAsync());
        var path = $"admin/refunds/{refund.Id}/mock-refund";
        Assert.Equal(HttpStatusCode.Unauthorized, (await anonymous.PostAsync(path, null)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.PostAsync(path, null)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.GetAsync("admin/refunds")).StatusCode);
        clock.Now = clock.Now.AddMinutes(1);
        var results = await Task.WhenAll(admin.PostAsync(path, null), admin.PostAsync(path, null));
        Assert.Single(results, r => r.StatusCode == HttpStatusCode.OK);
        Assert.Single(results, r => r.StatusCode == HttpStatusCode.Conflict);
        var done = Assert.Single((await admin.GetFromJsonAsync<Page<AdminRefundView>>("admin/refunds?status=Refunded", Json))!.Items);
        Assert.Empty((await admin.GetFromJsonAsync<Page<AdminRefundView>>("admin/refunds?status=Pending", Json))!.Items);
        Assert.Equal(owner, done.ProcessedById);
        Assert.Equal(clock.Now, done.RefundedAt);
        Assert.Equal(ticket.Fare, done.Amount);
        Assert.Equal(RefundStatus.Refunded, done.Status);
        var payment = (await student.GetFromJsonAsync<PaymentView>($"payments/{ticket.PaymentId}", Json))!;
        Assert.Equal(PaymentStatus.Succeeded, payment.Status);
        Assert.Equal(RefundStatus.Refunded, payment.RefundStatus);
        Assert.Equal(ticket.Fare, payment.Amount);
        Assert.Equal(ticket.Fare, payment.RefundAmount);
        var cancelled = (await admin.GetFromJsonAsync<AdminTicketView>($"admin/tickets/{ticket.Id}", Json))!;
        Assert.Equal(TicketStatus.Cancelled, cancelled.Status);
        Assert.Equal(RefundStatus.Refunded, cancelled.RefundStatus);
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.AuditLogs.CountAsync(a => a.Action == "MockRefundCompleted")));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.WalletTransactions.CountAsync()));
    }

    [PostgresFact]
    public async Task RefundInsertFailureRollsBackCancellationSeatAndHoldChanges()
    {
        var ticket = await Buy(alice, second, "paid");
        var hold = await Reserve(bob, second);
        // Inject an insert failure only inside this test's private schema.
        await Run<AppDbContext, int>(db => db.Database.ExecuteSqlRawAsync(
            """ALTER TABLE "Refunds" ADD CONSTRAINT "Test_RejectRefund" CHECK (false)"""));
        await Assert.ThrowsAsync<DbUpdateException>(() => Cancel(ticket.Id));
        await Assert.ThrowsAsync<DbUpdateException>(() => Run<TicketService, bool>(async service =>
        {
            await service.CancelTrip(owner, second, new("test"), default);
            return true;
        }));

        var trip = await Run<AppDbContext, Trip>(db => db.Trips.SingleAsync(t => t.Id == second));
        Assert.Equal((TripStatus.Scheduled, 1), (trip.Status, trip.OccupiedSeats));
        Assert.Equal(TicketStatus.Issued, await Run<AppDbContext, TicketStatus>(db => db.Tickets.Select(t => t.Status).SingleAsync()));
        Assert.Null(await Run<AppDbContext, DateTimeOffset?>(db =>
            db.Bookings.Where(b => b.Id == hold.Id).Select(b => b.ReleasedAt).SingleAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Refunds.CountAsync()));
        await Pay(bob, hold.Id, "still-live");
    }

    [PostgresFact]
    public async Task RefundAuditFailureLeavesTheRefundPending()
    {
        var ticket = await Buy(alice, first, "paid");
        await Cancel(ticket.Id);
        var id = await Run<AppDbContext, int>(db => db.Refunds.Select(r => r.Id).SingleAsync());
        await Run<AppDbContext, int>(db => db.Database.ExecuteSqlRawAsync(
            """ALTER TABLE "AuditLogs" ADD CONSTRAINT "Test_RejectCompletion" CHECK ("Action" <> 'MockRefundCompleted')"""));
        await Assert.ThrowsAsync<DbUpdateException>(() =>
            Run<AdministrationService, AdminRefundView>(s => s.MockRefund(owner, id, default)));
        var refund = await Run<AppDbContext, Refund>(db => db.Refunds.SingleAsync());
        Assert.Equal(RefundStatus.Pending, refund.Status);
        Assert.Null(refund.ProcessedById);
        Assert.Null(refund.RefundedAt);
        Assert.Equal(TicketStatus.Cancelled, await Run<AppDbContext, TicketStatus>(db => db.Tickets.Select(t => t.Status).SingleAsync()));
    }
}
