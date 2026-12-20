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
        foreach (var path in new[] { "admin/buses", "wallet", "payments", "tickets", "staff/trips" })
            Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync($"/api/v1/{path}")).StatusCode);

        foreach (var path in new[] { "tickets/purchase", $"staff/trips/{Guid.NewGuid()}/scan", $"admin/trips/{Guid.NewGuid()}/cancel" })
            Assert.Equal(HttpStatusCode.Unauthorized, (await client.PostAsJsonAsync($"/api/v1/{path}", new { })).StatusCode);
        Assert.Equal(HttpStatusCode.ServiceUnavailable, (await client.PostAsJsonAsync("/api/v1/auth/login",
            new { userName = Guid.NewGuid().ToString(), password = Guid.NewGuid().ToString() })).StatusCode);
    }
}
