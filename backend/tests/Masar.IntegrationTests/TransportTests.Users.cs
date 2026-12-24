using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace Masar.IntegrationTests;

public sealed partial class TransportTests
{
    private HttpClient PublicClient()
    {
        var client = factory.CreateClient();
        client.BaseAddress = new Uri("https://localhost/api/v1/");
        return client;
    }

    private Task<int> UniversityId() => Run<AppDbContext, int>(db => db.Universities.Select(u => u.Id).SingleAsync());

    private async Task<RegisterStudentRequest> StudentRequest() =>
        new("  New   Student  ", "new.student@example.test", "+970 599 123456", password, await UniversityId());

    private async Task<StudentProfileView> RegisterStudent(HttpClient client, RegisterStudentRequest request)
    {
        using var response = await client.PostAsJsonAsync("auth/register", request);
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var profile = (await response.Content.ReadFromJsonAsync<StudentProfileView>())!;
        userNames.Add(profile.UserId, request.Email);
        await AssertNoSecrets(response);
        return profile;
    }

    private static async Task AssertNoSecrets(HttpResponseMessage response)
    {
        response.EnsureSuccessStatusCode();
        var json = await response.Content.ReadAsStringAsync();
        var forbidden = new[] { "password", "passwordHash", "securityStamp", "concurrencyStamp", "qrToken",
            "tokenHash", "protectedToken", "idempotencyKey", "token", "refreshToken", "authenticatorKey" };
        using var document = JsonDocument.Parse(json);
        void Inspect(JsonElement element)
        {
            if (element.ValueKind == JsonValueKind.Object)
                foreach (var property in element.EnumerateObject())
                {
                    Assert.DoesNotContain(property.Name, forbidden, StringComparer.OrdinalIgnoreCase);
                    Inspect(property.Value);
                }
            else if (element.ValueKind == JsonValueKind.Array)
                foreach (var item in element.EnumerateArray())
                    Inspect(item);
        }
        Inspect(document.RootElement);
    }

    [PostgresFact]
    public async Task StudentRegistrationCreatesIdentityProfileWithoutWalletAndPreventsDuplicates()
    {
        using var client = PublicClient();
        var request = await StudentRequest();
        var profile = await RegisterStudent(client, request);
        Assert.Equal("New Student", profile.FullName);
        Assert.Equal(request.UniversityId, profile.UniversityId);
        Assert.True(profile.UserId > 0 && profile.Id > 0);
        await Run<UserManager<IdentityUser<int>>, bool>(async manager =>
        {
            var user = (await manager.FindByIdAsync(profile.UserId.ToString()))!;
            Assert.Equal([MasarRoles.Student], await manager.GetRolesAsync(user));
            Assert.True(await manager.CheckPasswordAsync(user, password));
            return true;
        });
        using var loggedIn = await Login(profile.UserId);
        Assert.Equal(profile, await loggedIn.GetFromJsonAsync<StudentProfileView>("students/me"));
        using var duplicate = await client.PostAsJsonAsync("auth/register", request with { Email = request.Email.ToUpperInvariant() });
        Assert.Equal(HttpStatusCode.Conflict, duplicate.StatusCode);
        Assert.Equal(3, await Run<AppDbContext, int>(db => db.Students.CountAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Wallets.CountAsync()));
    }

    [PostgresFact]
    public async Task ConcurrentStudentRegistrationHasOneWinner()
    {
        using var a = PublicClient();
        using var b = PublicClient();
        var request = await StudentRequest();
        var responses = await Task.WhenAll(a.PostAsJsonAsync("auth/register", request),
            b.PostAsJsonAsync("auth/register", request with { Email = request.Email.ToUpperInvariant() }));
        try
        {
            Assert.Equal(1, responses.Count(r => r.StatusCode == HttpStatusCode.Created));
            Assert.Equal(1, responses.Count(r => r.StatusCode == HttpStatusCode.Conflict));
            Assert.Equal(4, await Run<AppDbContext, int>(db => db.Users.CountAsync()));
            Assert.Equal(3, await Run<AppDbContext, int>(db => db.Students.CountAsync()));
            Assert.Equal(0, await Run<AppDbContext, int>(db => db.Wallets.CountAsync()));
        }
        finally { foreach (var response in responses) response.Dispose(); }
    }

    [PostgresFact]
    public async Task InvalidRegistrationAndMassAssignmentDoNotCreateAccounts()
    {
        using var client = PublicClient();
        var request = await StudentRequest();
        Assert.Equal(HttpStatusCode.BadRequest, (await client.PostAsJsonAsync("auth/register",
            request with { UniversityId = int.MaxValue })).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await client.PostAsJsonAsync("auth/register",
            request with { Password = "weak" })).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await client.PostAsJsonAsync("auth/register",
            new { request.FullName, request.Email, request.PhoneNumber, request.Password, request.UniversityId, role = "Admin" })).StatusCode);
        await Run<AppDbContext, int>(async db =>
        {
            (await db.Universities.SingleAsync()).IsActive = false;
            return await db.SaveChangesAsync();
        });
        Assert.Equal(HttpStatusCode.BadRequest, (await client.PostAsJsonAsync("auth/register", request)).StatusCode);
        Assert.Equal(3, await Run<AppDbContext, int>(db => db.Users.CountAsync()));
        Assert.Equal(2, await Run<AppDbContext, int>(db => db.Students.CountAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Wallets.CountAsync()));
    }

    [PostgresFact]
    public async Task RegistrationRollsBackIdentityRoleAndProfileWhenStudentWriteFails()
    {
        var request = await StudentRequest();
        // Fault injection only in this fixture's disposable schema.
        await Run<AppDbContext, int>(db => db.Database.ExecuteSqlRawAsync(
            """ALTER TABLE "Students" ADD CONSTRAINT "Test_RejectStudent" CHECK (false) NOT VALID"""));
        await Assert.ThrowsAsync<DbUpdateException>(() =>
            Run<UserService, StudentProfileView>(service => service.Register(request, default)));
        Assert.Equal(3, await Run<AppDbContext, int>(db => db.Users.CountAsync()));
        Assert.Equal(2, await Run<AppDbContext, int>(db => db.Students.CountAsync()));
        Assert.Equal(0, await Run<AppDbContext, int>(db => db.Wallets.CountAsync()));
        Assert.False(await Run<AppDbContext, bool>(db => db.Roles.AnyAsync(r => r.Name == MasarRoles.Student)));
    }

    [PostgresFact]
    public async Task StudentProfileIsOwnedAndRejectsProtectedFields()
    {
        using var student = await Login(alice);
        using var other = await Login(bob);
        using var admin = await Login(owner);
        var original = (await student.GetFromJsonAsync<StudentProfileView>("students/me"))!;
        var otherOriginal = await other.GetFromJsonAsync<StudentProfileView>("students/me");
        Assert.Equal(alice, original.UserId);
        Assert.Equal(bob, otherOriginal!.UserId);
        Assert.Equal(HttpStatusCode.Forbidden, (await admin.GetAsync("students/me")).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await student.PutAsJsonAsync("students/me",
            new { fullName = "Changed", phoneNumber = "+970599123456", userId = bob, universityId = 999, balance = 300 })).StatusCode);
        var updated = await student.PutAsJsonAsync("students/me", new UpdateStudentProfileRequest("Updated Name", "+970599123456"));
        updated.EnsureSuccessStatusCode();
        var profile = (await updated.Content.ReadFromJsonAsync<StudentProfileView>())!;
        Assert.Equal(original.UserId, profile.UserId);
        Assert.Equal(original.UniversityId, profile.UniversityId);
        Assert.Equal("Updated Name", profile.FullName);
        Assert.Equal(otherOriginal, await other.GetFromJsonAsync<StudentProfileView>("students/me"));
        using var relogin = await Login(alice);
        Assert.Equal(profile, await relogin.GetFromJsonAsync<StudentProfileView>("students/me"));
    }

    private async Task<UserView> ProvisionUser(HttpClient admin, string email, string role)
    {
        using var created = await admin.PostAsJsonAsync("admin/users",
            new ProvisionUserRequest(email, "+970599123456", password, role));
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        Assert.NotNull(created.Headers.Location);
        await AssertNoSecrets(created);
        var user = (await created.Content.ReadFromJsonAsync<UserView>())!;
        userNames.Add(user.Id, email);
        return user;
    }

    [PostgresFact]
    public async Task AdministrationFiltersUsersAndInvalidatesSessionsOnChanges()
    {
        using var student = await Login(alice);
        using var admin = await Login(owner);
        using var anonymous = PublicClient();
        foreach (var path in new[] { "users", "tickets", "payments", "ticket-scans", "refunds", "audit-logs", "dashboard", "settings" })
        {
            Assert.Equal(HttpStatusCode.Forbidden, (await student.GetAsync("admin/" + path)).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await anonymous.GetAsync("admin/" + path)).StatusCode);
        }
        var invalid = new ProvisionUserRequest("privileged@example.test", "+970599123456", password, MasarRoles.Admin);
        Assert.Equal(HttpStatusCode.Forbidden, (await student.PostAsJsonAsync("admin/users", invalid)).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/users", invalid)).StatusCode);
        var staff = await ProvisionUser(admin, "staff@example.test", MasarRoles.BusStaff);
        var busOwner = await ProvisionUser(admin, "busowner@example.test", MasarRoles.BusOwner);
        Assert.Equal([MasarRoles.BusOwner], busOwner.Roles);
        var list = (await admin.GetFromJsonAsync<Page<UserView>>("admin/users?role=BusStaff&search=STAFF&isActive=true&pageSize=1"))!;
        Assert.Equal(staff.Id, Assert.Single(list.Items).Id);
        Assert.False(list.HasMore);
        using var signedIn = await Login(staff.Id);
        Assert.Equal(HttpStatusCode.Forbidden, (await signedIn.GetAsync("admin/users")).StatusCode);
        var rolesPath = $"admin/users/{staff.Id}/roles";
        var activationPath = $"admin/users/{staff.Id}/activation";
        Assert.Equal(HttpStatusCode.Forbidden, (await signedIn.PutAsJsonAsync(rolesPath, new UserRolesRequest([MasarRoles.Admin]))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PutAsJsonAsync(rolesPath, new UserRolesRequest([MasarRoles.Student]))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PutAsJsonAsync(rolesPath, new UserRolesRequest(["SuperAdmin"]))).StatusCode);
        (await admin.PutAsJsonAsync(rolesPath, new UserRolesRequest([MasarRoles.BusOwner]))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Unauthorized, (await signedIn.GetAsync("staff/trips")).StatusCode);
        using var current = await Login(staff.Id);
        (await admin.PutAsJsonAsync(activationPath, new UserActivationRequest(false))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Unauthorized, (await current.GetAsync("staff/trips")).StatusCode);
        using var denied = await anonymous.PostAsJsonAsync("auth/login", new { userName = userNames[staff.Id], password });
        Assert.Equal(HttpStatusCode.Unauthorized, denied.StatusCode);
        var inactive = (await admin.GetFromJsonAsync<Page<UserView>>("admin/users?isActive=false"))!;
        Assert.Equal(staff.Id, Assert.Single(inactive.Items).Id);
        (await admin.PutAsJsonAsync(activationPath, new UserActivationRequest(true))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Unauthorized, (await current.GetAsync("staff/trips")).StatusCode);
        using var reactivated = await Login(staff.Id);
        (await reactivated.GetAsync("staff/trips")).EnsureSuccessStatusCode();
        await AssertNoSecrets(await admin.GetAsync("admin/users"));
        await AssertNoSecrets(await admin.GetAsync($"admin/users/{staff.Id}"));
    }

    [PostgresFact]
    public async Task LastAdministratorCannotBeDisabledOrDemotedEvenConcurrently()
    {
        using var admin = await Login(owner);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PutAsJsonAsync($"admin/users/{owner}/activation",
            new UserActivationRequest(false))).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PutAsJsonAsync($"admin/users/{owner}/roles",
            new UserRolesRequest([]))).StatusCode);
        var secondAdmin = await ProvisionUser(admin, "second.admin@example.test", MasarRoles.BusStaff);
        using var prior = await Login(secondAdmin.Id);
        (await admin.PutAsJsonAsync($"admin/users/{secondAdmin.Id}/roles",
            new UserRolesRequest([MasarRoles.Admin]))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Unauthorized, (await prior.GetAsync("admin/users")).StatusCode);
        using var secondClient = await Login(secondAdmin.Id);
        var results = await Task.WhenAll(admin.PutAsJsonAsync($"admin/users/{owner}/activation", new UserActivationRequest(false)),
            secondClient.PutAsJsonAsync($"admin/users/{secondAdmin.Id}/roles", new UserRolesRequest([])));
        try
        {
            Assert.Equal(1, results.Count(r => r.IsSuccessStatusCode));
            Assert.Equal(1, results.Count(r => r.StatusCode == HttpStatusCode.Conflict));
            Assert.Equal(1, await Run<AppDbContext, int>(db => db.Users.CountAsync(u =>
                EF.Property<bool>(u, "IsActive") && db.UserRoles.Any(ur => ur.UserId == u.Id &&
                    db.Roles.Any(r => r.Id == ur.RoleId && r.Name == MasarRoles.Admin)))));
        }
        finally { foreach (var response in results) response.Dispose(); }
    }

    [PostgresFact]
    public async Task BootstrapIsOnlyAllowedBeforeAnyAdministratorExists()
    {
        var email = "initial.admin@example.test";
        async Task<bool> Bootstrap(UserService service)
        {
            await service.BootstrapAdministrator(email, "+970599123456", password, default);
            return true;
        }
        var error = await Assert.ThrowsAsync<RuleException>(() => Run<UserService, bool>(Bootstrap));
        Assert.Equal("AdministratorAlreadyExists", error.Message);
        // Remove only the fixture's admin membership to simulate an unprovisioned installation.
        await Run<AppDbContext, int>(db => db.UserRoles.ExecuteDeleteAsync());
        Assert.True(await Run<UserService, bool>(Bootstrap));
        error = await Assert.ThrowsAsync<RuleException>(() => Run<UserService, bool>(Bootstrap));
        Assert.Equal("AdministratorAlreadyExists", error.Message);
        var id = await Run<AppDbContext, int>(db => db.Users.Where(u => u.Email == email).Select(u => u.Id).SingleAsync());
        userNames.Add(id, email);
        using var admin = await Login(id);
        (await admin.GetAsync("admin/dashboard")).EnsureSuccessStatusCode();
    }

    [PostgresFact]
    public async Task AdministrationReadsFilteredOperationsWithoutSecretsAndPreservesCancellationSettings()
    {
        var paid = await Buy(alice, first, "private-attempt-key");
        var cancelled = await Buy(bob, second, "private-attempt-key-2");
        await Run<TicketService, TicketView>(s => s.Cancel(bob, cancelled.Id, default));
        clock.Now = clock.Now.AddHours(2);
        Assert.Equal(ScanResult.Valid, (await Scan(first, paid.QrToken!)).Result);
        using var admin = await Login(owner);
        var tickets = (await admin.GetFromJsonAsync<Page<AdminTicketView>>($"admin/tickets?tripId={first}&status=Used", Json))!;
        var ticket = Assert.Single(tickets.Items);
        Assert.Equal(paid.Id, ticket.Id);
        var payments = (await admin.GetFromJsonAsync<Page<AdminPaymentView>>($"admin/payments?tripId={second}&status=Succeeded", Json))!;
        var payment = Assert.Single(payments.Items);
        Assert.Equal(cancelled.PaymentId, payment.Id);
        var scans = (await admin.GetFromJsonAsync<Page<AdminScanView>>($"admin/ticket-scans?ticketId={paid.Id}&result=Valid", Json))!;
        var scan = Assert.Single(scans.Items);
        Assert.Equal(RefundStatus.Pending, payment.RefundStatus);
        Assert.Equal("Bob Ali", payment.StudentName);
        Assert.Equal(cancelled.Fare, payment.RefundAmount);
        var refunds = (await admin.GetFromJsonAsync<Page<AdminRefundView>>($"admin/refunds?tripId={second}&status=Pending", Json))!;
        var entry = Assert.Single(refunds.Items);
        Assert.Equal(cancelled.Fare, entry.Amount);
        var audits = (await admin.GetFromJsonAsync<Page<AdminAuditView>>("admin/audit-logs?action=TicketIssued&pageSize=1", Json))!;
        Assert.True(audits.HasMore);
        var audit = Assert.Single(audits.Items);
        var dashboard = (await admin.GetFromJsonAsync<DashboardSummary>("admin/dashboard", Json))!;
        Assert.Equal(2, dashboard.Students);
        Assert.Equal(1, dashboard.Tickets.Single(t => t.Status == TicketStatus.Used).Count);
        Assert.Equal(1, dashboard.Tickets.Single(t => t.Status == TicketStatus.Cancelled).Count);
        Assert.Equal(1, dashboard.Refunds.Single(r => r.Status == RefundStatus.Pending).Count);
        Assert.Equal(new SystemSettingsView(120, 30, 10, 60, 30), await admin.GetFromJsonAsync<SystemSettingsView>("admin/settings"));
        foreach (var path in new[] { "tickets", $"tickets/{ticket.Id}", "payments", $"payments/{payment.Id}",
            "ticket-scans", $"ticket-scans/{scan.Id}", "refunds", $"refunds/{entry.Id}",
            "audit-logs", $"audit-logs/{audit.Id}", "dashboard", "settings" })
        {
            using var response = await admin.GetAsync("admin/" + path);
            await AssertNoSecrets(response);
            var content = await response.Content.ReadAsStringAsync();
            Assert.DoesNotContain(paid.QrToken!, content);
            Assert.DoesNotContain("private-attempt-key", content);
        }
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.GetAsync("admin/payments?pageSize=101")).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.GetAsync("admin/tickets?from=2027-02-01&to=2027-01-01")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await admin.GetAsync("admin/tickets/2147483647")).StatusCode);
    }
}

