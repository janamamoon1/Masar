using System.Data.Common;
using System.Net;
using System.Net.Http.Json;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Xunit;

namespace Masar.IntegrationTests;

public sealed class AdministrationQueryTests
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
    public async Task AdminAndProfileReadQueriesCompileWithoutDatabase()
    {
        await using var db = OpenContext();
        // These read-only service methods do not call Identity managers.
        var users = new UserService(db, null!, null!, TimeProvider.System);
        var admin = new AdministrationService(db, TimeProvider.System, new FinancialSimulation(false));
        var from = DateTimeOffset.UtcNow.AddDays(-1);
        var to = from.AddDays(1);
        // The interceptor throws only after EF has translated the query and tries to open a connection.
        await Assert.ThrowsAsync<QueryCompiledException>(() => users.List("test_%", MasarRoles.Student, true, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => users.Details(1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => users.Profile(1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Tickets(1, 1, TicketStatus.Used, from, to, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Payments(1, 1, PaymentStatus.Refunded, from, to, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Scans(1, 1, 1, 1, ScanResult.Valid, from, to, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Refunds(1, 1, RefundStatus.Pending, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Audits(1, 1, 1, "TicketIssued", from, to, 1, 20, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Ticket(1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Payment(1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Scan(1, 1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Refund(1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Audit(1, default));
        await Assert.ThrowsAsync<QueryCompiledException>(() => admin.Settings(default));
        Assert.False(db.Database.HasPendingModelChanges());
        var userType = db.Model.FindEntityType(typeof(IdentityUser<int>))!;
        Assert.NotNull(userType.FindProperty("IsActive"));
        Assert.True(userType.GetIndexes().Single(i => i.Properties.Single().Name == "NormalizedEmail").IsUnique);
    }

    [Fact]
    public async Task InvalidInputsAreRejectedWithoutOpeningDatabase()
    {
        await using var db = OpenContext();
        var users = new UserService(db, null!, null!, TimeProvider.System);
        var admin = new AdministrationService(db, TimeProvider.System, new FinancialSimulation(false));
        var request = new RegisterStudentRequest("Student", "wrong", "+970599123456", "example", 1);
        Assert.Equal("InvalidEmail", (await Assert.ThrowsAsync<RuleException>(() => users.Register(request, default))).Message);
        Assert.Equal("InvalidPhoneNumber", (await Assert.ThrowsAsync<RuleException>(() =>
            users.Register(request with { Email = "test@example.test", PhoneNumber = "letters" }, default))).Message);
        Assert.Equal("InvalidProvisioningRole", (await Assert.ThrowsAsync<RuleException>(() =>
            users.Provision(1, new("test@example.test", "+970599123456", "example", MasarRoles.Admin), default))).Message);
        Assert.Equal("InvalidRole", (await Assert.ThrowsAsync<RuleException>(() =>
            users.ReplaceRoles(1, 2, new(["Unknown"]), default))).Message);
        await Assert.ThrowsAsync<RuleException>(() => users.List(null, null, null, 0, 20, default));
        await Assert.ThrowsAsync<RuleException>(() => admin.Tickets(null, null, null, null, null, 1, 101, default));
        var now = DateTimeOffset.UtcNow;
        await Assert.ThrowsAsync<RuleException>(() => admin.Audits(null, null, null, null, now, now, 1, 20, default));
    }

    [Fact]
    public async Task PublicRegistrationRejectsRoleAndInvalidInputWithoutDatabase()
    {
        using var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
            builder.UseSetting("ConnectionStrings:DefaultConnection", "Host=example.invalid;Database=validation_only"));
        using var client = factory.CreateClient();
        var path = "/api/v1/auth/register";
        Assert.Equal(HttpStatusCode.BadRequest, (await client.PostAsJsonAsync(path,
            new { fullName = "Student", email = "test@example.test", phoneNumber = "+970599123456",
                password = Guid.NewGuid().ToString(), universityId = 1, role = "Admin" })).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await client.PostAsJsonAsync(path,
            new RegisterStudentRequest("Student", "invalid", "+970599123456", Guid.NewGuid().ToString(), 1))).StatusCode);
    }
}
