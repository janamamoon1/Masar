using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using Masar.Api;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Xunit;

namespace Masar.IntegrationTests;

public sealed partial class TransportTests
{
    [PostgresFact]
    public async Task QrBoundariesUseServerClockAndNeverPersistExpiryAsTicketStatus()
    {
        var early = await Buy(alice, first, "early");
        var last = await Buy(alice, second, "last");
        var late = await Buy(bob, second, "late");
        var opening = clock.Now.AddHours(2);
        var closing = clock.Now.AddHours(4.5);
        using var client = await Login(owner);
        var path = $"staff/trips/{first}/scan";
        using var forged = await client.PostAsJsonAsync(path, new { early.QrToken, scannedAt = opening });
        Assert.Equal(HttpStatusCode.BadRequest, forged.StatusCode);
        clock.Now = opening.AddMicroseconds(-1);
        Assert.Equal(new ScanView(ScanResult.Invalid, null), await Scan(first, early.QrToken!));
        clock.Now = opening;
        Assert.Equal(ScanResult.Valid, (await Scan(first, early.QrToken!)).Result);
        clock.Now = closing.AddMicroseconds(-1);
        Assert.Equal(ScanResult.Valid, (await Scan(second, last.QrToken!)).Result);
        clock.Now = closing;
        Assert.Equal(new ScanView(ScanResult.Expired, null), await Scan(second, late.QrToken!));
        clock.Now = closing.AddHours(1);
        Assert.Equal(ScanResult.Expired, (await Scan(second, late.QrToken!)).Result);
        Assert.Equal(ScanResult.AlreadyUsed, (await Scan(second, last.QrToken!)).Result);
        var ticket = await Run<AppDbContext, Ticket>(db => db.Tickets.SingleAsync(t => t.Id == late.Id));
        Assert.Equal(TicketStatus.Issued, ticket.Status);
        Assert.Null(ticket.UsedAt);
    }

    [PostgresFact]
    public async Task QrOwnerAndStaffRaceForOneUseAndOnlyAssignedOwnerReadsHistory()
    {
        using var admin = await Login(owner);
        var operatorUser = await ProvisionUser(admin, "operator@example.test", MasarRoles.BusStaff);
        using var staff = await Login(operatorUser.Id);
        var ticket = await Buy(alice, first, "qr");
        var other = await Buy(bob, second, "foreign");
        clock.Now = clock.Now.AddHours(2);
        var path = $"staff/trips/{first}";
        var assignments = $"admin/trips/{first}/staff";
        var request = new ScanRequest(ticket.QrToken!);
        (await admin.PostAsJsonAsync($"admin/buses/{busId}/members", new AddMember(operatorUser.Id))).EnsureSuccessStatusCode();

        async Task Denied(HttpClient client)
        {
            using var result = await client.PostAsJsonAsync($"{path}/scan", request);
            Assert.Equal(HttpStatusCode.Forbidden, result.StatusCode);
            Assert.Equal(new ScanView(ScanResult.UnauthorizedOperator, null), await result.Content.ReadFromJsonAsync<ScanView>(Json));
        }

        await Denied(staff);
        (await admin.PutAsJsonAsync(assignments, new StaffRequest([owner, operatorUser.Id]))).EnsureSuccessStatusCode();
        foreach (var resource in new[] { "manifest", "passengers", "scans" })
            Assert.Equal(HttpStatusCode.Forbidden, (await staff.GetAsync($"{path}/{resource}")).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await staff.GetAsync("admin/ticket-scans")).StatusCode);
        Assert.Equal(ScanResult.WrongTrip, (await Scan(first, other.QrToken!)).Result);
        var responses = await Task.WhenAll(staff.PostAsJsonAsync($"{path}/scan", request),
            admin.PostAsJsonAsync($"{path}/scan", request));
        var scans = await Task.WhenAll(responses.Select(r => r.Content.ReadFromJsonAsync<ScanView>(Json)));
        Assert.Single(scans, s => s!.Result == ScanResult.Valid);
        Assert.Single(scans, s => s!.Result == ScanResult.AlreadyUsed);
        var passengers = (await admin.GetFromJsonAsync<Page<ManifestPassenger>>($"{path}/passengers", Json))!;
        Assert.Equal(ticket.Id, Assert.Single(passengers.Items).TicketNumber);
        var history = (await admin.GetFromJsonAsync<Page<AdminScanView>>($"{path}/scans", Json))!;
        Assert.Equal(4, history.Items.Count);
        Assert.Null(Assert.Single(history.Items, s => s.Result == ScanResult.WrongTrip).TicketId);
                var denied = Assert.Single(history.Items, s => s.Result == ScanResult.UnauthorizedOperator);
        Assert.Equal((first, operatorUser.Id, (int?)null), (denied.TripId, denied.StaffId, denied.TicketId));
        var valid = Assert.Single(history.Items, s => s.Result == ScanResult.Valid);
        (await admin.PutAsJsonAsync(assignments, new StaffRequest([operatorUser.Id]))).EnsureSuccessStatusCode();
        await Denied(admin);
        foreach (var resource in new[] { "manifest", "passengers", "scans" })
            Assert.Equal(HttpStatusCode.Forbidden, (await admin.GetAsync($"{path}/{resource}")).StatusCode);
        Assert.Empty((await admin.GetFromJsonAsync<Page<AdminScanView>>($"admin/ticket-scans?tripId={first}", Json))!.Items);
        Assert.Equal(HttpStatusCode.NotFound, (await admin.GetAsync($"admin/ticket-scans/{valid.Id}")).StatusCode);
        (await admin.PutAsJsonAsync($"admin/users/{operatorUser.Id}/roles", new UserRolesRequest([MasarRoles.BusOwner]))).EnsureSuccessStatusCode();
        using var changed = await Login(operatorUser.Id);
        await Denied(changed);
        Assert.Equal(HttpStatusCode.Forbidden, (await changed.GetAsync($"{path}/passengers")).StatusCode);
    }

    [PostgresFact]
    public async Task QrSettingsAreAdminOnlyAndExistingBookingsAndTicketsKeepTheirTerms()
    {
        using var admin = await Login(owner);
        using var student = await Login(alice);
        var original = new SystemSettingsView(120, 30, 10, 60, 30);
        var replacement = new SystemSettingsView(15, 45, 20, 10, 5);
        var ticket = await Buy(alice, second, "original");
        var hold = await Reserve(bob, first);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.PutAsJsonAsync("admin/settings", replacement)).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PutAsJsonAsync("admin/settings", original with { HoldMinutes = 0 })).StatusCode);
        Assert.Equal(original, await admin.GetFromJsonAsync<SystemSettingsView>("admin/settings"));
        (await admin.PutAsJsonAsync("admin/settings", replacement)).EnsureSuccessStatusCode();
        Assert.Equal(replacement, await admin.GetFromJsonAsync<SystemSettingsView>("admin/settings"));
        Assert.Equal(hold, await Reserve(bob, first));
        Assert.Equal(clock.Now.AddMinutes(20), (await Reserve(bob, second)).ExpiresAt);
        var newer = await Buy(bob, second, "new");
        var cancellable = await Buy(alice, third, "cancel");
        clock.Now = ticket.IssuedAt.AddMinutes(135);
        Assert.Equal("SalesClosed", await Outcome(Reserve(alice, first)));
        Assert.False((await student.GetFromJsonAsync<TripView>($"trips/{first}", Json))!.IsBookable);
        Assert.Equal("CancellationClosed", await Outcome(Cancel(ticket.Id)));
        clock.Now = ticket.IssuedAt.AddHours(3);
        Assert.Equal(ScanResult.Valid, (await Scan(second, ticket.QrToken!)).Result);
        Assert.Equal(ScanResult.Invalid, (await Scan(second, newer.QrToken!)).Result);
        clock.Now = ticket.IssuedAt.AddMinutes(245);
        Assert.Equal(ScanResult.Expired, (await Scan(second, newer.QrToken!)).Result);
        clock.Now = ticket.IssuedAt.AddMinutes(285);
        Assert.Equal(TicketStatus.Cancelled, (await Cancel(cancellable.Id)).Status);
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.AuditLogs.CountAsync(a => a.Action == "SettingsUpdated")));
        Assert.Equal(ticket.Fare, await Run<AppDbContext, decimal>(db =>
            db.Payments.Where(p => p.Id == ticket.PaymentId).Select(p => p.Amount).SingleAsync()));
    }

    [PostgresFact]
    public async Task QrUpgradeRetainsExistingBookingsPaidTicketsAndValidationHistory()
    {
        var hold = await Reserve(alice, first);
        var issued = await Buy(bob, second, "issued");
        var used = await Buy(alice, third, "used");
        clock.Now = clock.Now.AddHours(4);
        Assert.Equal(ScanResult.Valid, (await Scan(third, used.QrToken!)).Result);
        await Run<AppDbContext, bool>(async db =>
        {
            // Only the fixture's disposable schema is used to exercise the previous release boundary.
            var migrator = db.Database.GetService<IMigrator>();
            await migrator.MigrateAsync("20261224213249_BookingAndMockRefunds");
            await migrator.MigrateAsync();
            Assert.Equal(hold.ExpiresAt, (await db.Bookings.SingleAsync(b => b.Id == hold.Id)).ExpiresAt);
            var ticket = await db.Tickets.Include(t => t.Payment).SingleAsync(t => t.Id == issued.Id);
            Assert.Equal((issued.PaymentId, issued.Fare, PaymentStatus.Succeeded),
                (ticket.Payment.Id, ticket.Payment.Amount, ticket.Payment.Status));
            Assert.Equal((120, 60, 30), (ticket.CancellationLeadMinutes, ticket.QrOpeningMinutes, ticket.QrClosingMinutes));
            var history = await db.TicketScans.SingleAsync();
            Assert.Equal((used.Id, ScanResult.Valid, clock.Now), (history.TicketId!.Value, history.Result, history.ScannedAt));
            return true;
        });
        Assert.Equal(ScanResult.Valid, (await Scan(second, issued.QrToken!)).Result);
        Assert.Equal(ScanResult.AlreadyUsed, (await Scan(third, used.QrToken!)).Result);
    }

    [PostgresFact]
    public async Task QrAuthenticatedScanLogsExcludeSecretsAndLimitsFollowTheOperator()
    {
        var logs = new SecurityControlTests.Capture();
        using var observed = factory.WithWebHostBuilder(b => b.UseSetting("Logging:LogLevel:Default", "Trace")
            .ConfigureLogging(logging => logging.ClearProviders().AddProvider(logs).SetMinimumLevel(LogLevel.Trace)));
        async Task<HttpClient> SignIn(int id)
        {
            var client = observed.CreateClient();
            client.BaseAddress = new Uri("https://localhost/api/v1/");
            var login = await client.PostAsJsonAsync("auth/login", new { userName = userNames[id], password });
            var access = (await login.Content.ReadFromJsonAsync<AccessToken>())!;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", access.Token);
            return client;
        }

        using var student = await SignIn(alice);
        using var assigned = await SignIn(owner);
        var attempt = Guid.NewGuid().ToString();
        var reservation = await student.PostAsJsonAsync("bookings", Request(first));
        var hold = (await reservation.Content.ReadFromJsonAsync<BookingView>())!;
        var purchase = await student.PostAsJsonAsync($"bookings/{hold.Id}/pay", new PaymentRequest(attempt));
        var ticket = (await purchase.Content.ReadFromJsonAsync<TicketView>(Json))!;
        clock.Now = clock.Now.AddHours(2);
        var path = $"staff/trips/{first}/scan";
        var request = new ScanRequest(ticket.QrToken!);
        var accepted = await assigned.PostAsJsonAsync(path, request);
        Assert.Equal(ScanResult.Valid, (await accepted.Content.ReadFromJsonAsync<ScanView>(Json))!.Result);
        Assert.NotEmpty(logs.Messages);
        foreach (var secret in new[] { ticket.QrToken!, attempt, password, assigned.DefaultRequestHeaders.Authorization!.Parameter!,
            student.DefaultRequestHeaders.Authorization!.Parameter!, "Alice Saleh" })
            Assert.False(logs.Messages.Any(text => text.Contains(secret)), "Sensitive HTTP data appeared in application logs.");
        for (int i = 1; i < 60; i++)
        {
            using var invalid = await assigned.PostAsJsonAsync(path, new { });
            Assert.Equal(HttpStatusCode.BadRequest, invalid.StatusCode);
        }
        Assert.Equal(HttpStatusCode.TooManyRequests, (await assigned.PostAsJsonAsync($"staff/trips/{second}/scan", request)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.PostAsJsonAsync(path, request)).StatusCode);
    }

    [PostgresFact]
    public async Task QrProductionCannotSimulateChargesOrRefundsEvenWithMockConfiguration()
    {
        var ticket = await Buy(alice, first, "before");
        await Cancel(ticket.Id);
        var refundId = await Run<AppDbContext, int>(db => db.Refunds.Select(r => r.Id).SingleAsync());
        var hold = await Reserve(bob, second);
        using var production = factory.WithWebHostBuilder(b =>
            b.UseEnvironment("Production").UseSetting("MockPayment:Enabled", "true"));
        await using var scope = production.Services.CreateAsyncScope();
        var services = scope.ServiceProvider;
        Assert.Equal("FinancialSimulationDisabled", await Outcome(services.GetRequiredService<TicketService>()
            .Pay(bob, hold.Id, new("blocked"), default)));
        Assert.Equal("FinancialSimulationDisabled", await Outcome(services.GetRequiredService<AdministrationService>()
            .MockRefund(owner, refundId, default)));
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Payments.CountAsync()));
        Assert.Equal(RefundStatus.Pending, await Run<AppDbContext, RefundStatus>(db => db.Refunds.Select(r => r.Status).SingleAsync()));
    }
}
