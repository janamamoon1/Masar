using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using Masar.Api;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Masar.IntegrationTests;

public sealed partial class TransportTests
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter() }
    };

    private async Task<HttpClient> Login(int user)
    {
        var client = factory.CreateClient();
        client.BaseAddress = new Uri("https://localhost/api/v1/");
        using var response = await client.PostAsJsonAsync("auth/login", new { userName = userNames[user], password });
        response.EnsureSuccessStatusCode();
        var access = await response.Content.ReadFromJsonAsync<AccessToken>();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", access!.Token);
        return client;
    }

    [PostgresFact]
    public async Task LoginOwnershipMockPaymentAndAssignedStaffAreEnforced()
    {
        using var student = await Login(alice);
        using var other = await Login(bob);
        using var admin = await Login(owner);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.GetAsync("admin/buses")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await admin.GetAsync("admin/wallet-transactions")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await student.GetAsync("wallet")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await student.GetAsync("wallet/transactions")).StatusCode);
        using var reservation = await student.PostAsJsonAsync("bookings", Request(first), Json);
        reservation.EnsureSuccessStatusCode();
        var hold = (await reservation.Content.ReadFromJsonAsync<BookingView>(Json))!;
        var payPath = $"bookings/{hold.Id}/pay";
        Assert.Equal(HttpStatusCode.NotFound, (await other.PostAsJsonAsync(payPath, new PaymentRequest("key"))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await student.PostAsJsonAsync(payPath,
            new { idempotencyKey = "key", amount = 0.01m })).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await student.PostAsJsonAsync(payPath,
            new { idempotencyKey = "key", paymentMethod = "InternalWallet" })).StatusCode);
        var purchase = await student.PostAsJsonAsync(payPath, new PaymentRequest("key"), Json);
        purchase.EnsureSuccessStatusCode();
        var ticket = (await purchase.Content.ReadFromJsonAsync<TicketView>(Json))!;
        Assert.True(ticket.Id > 0);
        Assert.True(ticket.PaymentId > 0);
        Assert.Equal(ticket.Id, await Run<AppDbContext, int>(db => db.AuditLogs
            .Where(a => a.Action == "TicketIssued").Select(a => a.ResourceId).SingleAsync()));
        Assert.Equal(43, ticket.QrToken!.Length);
        var qr = await student.GetAsync($"tickets/{ticket.Id}/qr");
        Assert.Equal("image/png", qr.Content.Headers.ContentType?.MediaType);
        Assert.True(qr.Headers.CacheControl?.NoStore);
        Assert.True((await qr.Content.ReadAsByteArrayAsync()).AsSpan().StartsWith(new byte[] { 137, 80, 78, 71 }));
        Assert.Equal(HttpStatusCode.NotFound, (await other.GetAsync($"tickets/{ticket.Id}/qr")).StatusCode);
        Assert.True(purchase.Headers.CacheControl?.NoStore);
        Assert.Equal(7.50m, ticket.Fare);
        Assert.Null(Assert.Single((await student.GetFromJsonAsync<List<TicketView>>("tickets", Json))!).QrToken);
        Assert.Equal(HttpStatusCode.NotFound, (await other.GetAsync($"tickets/{ticket.Id}")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await other.PostAsync($"tickets/{ticket.Id}/cancel", null)).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await other.GetAsync($"payments/{ticket.PaymentId}")).StatusCode);
        Assert.Empty((await other.GetFromJsonAsync<List<PaymentView>>("payments", Json))!);
        var payment = await student.GetFromJsonAsync<PaymentView>($"payments/{ticket.PaymentId}", Json);
        Assert.Equal(ticket.Id, payment!.TicketId);
        var path = $"staff/trips/{first}";
        Assert.Equal(HttpStatusCode.Forbidden, (await other.GetAsync($"{path}/manifest")).StatusCode);
        var scan = new ScanRequest(ticket.QrToken);
        Assert.Equal(HttpStatusCode.Forbidden, (await other.PostAsJsonAsync($"{path}/scan", scan)).StatusCode);
        Assert.Equal(6, (await admin.GetFromJsonAsync<List<ManifestStop>>($"{path}/manifest"))!.Count);
        clock.Now = clock.Now.AddHours(2);
        var result = await admin.PostAsJsonAsync($"{path}/scan", scan);
        var verification = (await result.Content.ReadFromJsonAsync<ScanView>(Json))!;
        Assert.Equal(ScanResult.Valid, verification.Result);
        Assert.Equal(new ScannedTicket(ticket.Id, "Alice Saleh", "Campus Express", Direction.Outbound,
            clock.Now.AddHours(1), "Stop 1", "Stop 5", "Bus One", "ABC", TicketStatus.Used), verification.Ticket);
        Assert.Null((await student.GetFromJsonAsync<TicketView>($"tickets/{ticket.Id}", Json))!.QrToken);
        Assert.Equal(HttpStatusCode.Conflict, (await student.GetAsync($"tickets/{ticket.Id}/qr")).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await student.PostAsync($"tickets/{ticket.Id}/cancel", null)).StatusCode);
    }

    [PostgresFact]
    public async Task FleetChangesPreserveSnapshotsAndControlAccess()
    {
        using var admin = await Login(owner);
        Assert.True(await Run<UserManager<IdentityUser<int>>, bool>(async manager =>
            (await manager.AddToRoleAsync((await manager.FindByIdAsync(alice.ToString()))!, MasarRoles.BusStaff)).Succeeded));
        using var member = await Login(alice);
        var bus = $"admin/buses/{busId}";
        var assignment = $"admin/trips/{first}/staff";
        var update = new BusRequest(owner, " abc ", 12, false);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync("admin/buses", update)).StatusCode);
        using var created = await admin.PostAsJsonAsync("admin/buses", update with { PlateNumber = "DEF" });
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var createdBus = (await created.Content.ReadFromJsonAsync<Bus>())!;
        Assert.True(createdBus.Id > 0);
        Assert.NotEqual(busId, createdBus.Id);
        Assert.Equal(createdBus.Id, await Run<AppDbContext, int>(db => db.AuditLogs
            .Where(a => a.Action == "BusCreated").Select(a => a.ResourceId).SingleAsync()));
        (await admin.PutAsJsonAsync(bus, update)).EnsureSuccessStatusCode();
        Assert.Equal(12, (await admin.GetFromJsonAsync<Bus>(bus))!.Capacity);
        Assert.Equal(1, await Run<AppDbContext, int>(db => db.Trips.Where(t => t.Id == first).Select(t => t.Capacity).SingleAsync()));
        Assert.Equal("SalesClosed", await Outcome(Buy(bob, first, "disabled")));
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PutAsJsonAsync(assignment, new StaffRequest([alice]))).StatusCode);
        (await admin.PostAsJsonAsync($"{bus}/members", new AddMember(alice))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync($"{bus}/members", new AddMember(alice))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PutAsJsonAsync(assignment, new StaffRequest([alice, alice]))).StatusCode);
        (await admin.PutAsJsonAsync(assignment, new StaffRequest([alice]))).EnsureSuccessStatusCode();
        Assert.Equal(first, Assert.Single((await member.GetFromJsonAsync<List<Assignment>>("staff/trips", Json))!).TripId);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.DeleteAsync($"{bus}/members/{alice}")).StatusCode);
        (await admin.PutAsJsonAsync(assignment, new StaffRequest([]))).EnsureSuccessStatusCode();
        (await admin.DeleteAsync($"{bus}/members/{alice}")).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Forbidden, (await member.GetAsync($"staff/trips/{first}/manifest")).StatusCode);
    }

    [PostgresFact]
    public async Task FailedPaymentIsReplayableButNewKeyCanSucceed()
    {
        using var declining = factory.WithWebHostBuilder(b => b.ConfigureServices(services =>
            services.AddSingleton<IPaymentProvider>(new MockPaymentProvider(true, new FinancialSimulation(true)))));
        await using var scope = declining.Services.CreateAsyncScope();
        var hold = await Reserve(alice, first);
        var service = scope.ServiceProvider.GetRequiredService<TicketService>();
        Assert.Equal("MockDeclined", await Outcome(service.Pay(alice, hold.Id, new("fail"), default)));
        Assert.Equal("MockDeclined", await Outcome(Pay(alice, hold.Id, "fail")));
        var failed = await Run<AppDbContext, Payment>(db => db.Payments.SingleAsync());
        Assert.Equal(PaymentStatus.Failed, failed.Status);
        Assert.Equal(hold.Fare, failed.Amount);
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Tickets.CountAsync()));
        var ticket = await Pay(alice, hold.Id, "success");
        Assert.Equal(hold.Fare, ticket.Fare);
        Assert.Equal(2, await Run<AppDbContext, int>(db => db.Payments.CountAsync()));
    }
}
