using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Masar.IntegrationTests;

public sealed class ApiAccessTests
{
    [Theory]
    [InlineData("Production")]
    [InlineData("Staging")]
    public async Task BusinessEndpointsRequireCredentialsAndDocumentationIsPrivate(string environment)
    {
        using var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(b =>
            b.UseEnvironment(environment).UseSetting("ConnectionStrings:DefaultConnection", "").UseSetting("Jwt:SigningKey", ""));
        using var client = factory.CreateClient();
        Assert.Equal(HttpStatusCode.NotFound, (await client.GetAsync("/openapi/v1.json")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await client.GetAsync("/scalar/v1")).StatusCode);
        foreach (var path in new[] { "admin/buses", "payments", "tickets", "staff/trips",
            "admin/universities", "admin/cities", "admin/stops", "catalog/cities", "catalog/stops", "admin/routes", "admin/trips", "routes", "trips", "trips/1/stops", "students/me", "admin/users", "admin/tickets", "admin/payments", "admin/ticket-scans", "admin/refunds", "admin/audit-logs", "admin/dashboard", "admin/settings" })
            Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync($"/api/v1/{path}")).StatusCode);

        foreach (var path in new[] { "bookings", "bookings/1/pay", "admin/refunds/1/mock-refund", "staff/trips/1/scan", "admin/trips/1/cancel",
            "admin/universities", "admin/cities", "admin/stops", "admin/routes", "admin/trips", "admin/trips/1/start", "admin/trips/1/complete", "admin/users" })
            Assert.Equal(HttpStatusCode.Unauthorized, (await client.PostAsJsonAsync($"/api/v1/{path}", new { })).StatusCode);
        Assert.Equal(HttpStatusCode.ServiceUnavailable, (await client.PostAsJsonAsync("/api/v1/auth/login",
            new { userName = Guid.NewGuid().ToString(), password = Guid.NewGuid().ToString() })).StatusCode);
    }
}
