using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Masar.IntegrationTests;

public sealed class DatabaseConfigurationTests
{
    [Fact]
    public void ApiRegistersScopedPostgresContextWithConfiguredConnection()
    {
        const string connection = "Host=example.invalid;Database=configuration_test";
        using var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
            builder.UseSetting("ConnectionStrings:DefaultConnection", connection));
        using var first = factory.Services.CreateScope();
        using var second = factory.Services.CreateScope();

        var context = first.ServiceProvider.GetRequiredService<AppDbContext>();
        Assert.Same(context, first.ServiceProvider.GetRequiredService<AppDbContext>());
        Assert.NotSame(context, second.ServiceProvider.GetRequiredService<AppDbContext>());
        Assert.True(context.Database.IsNpgsql());
        Assert.True(connection == context.Database.GetConnectionString());
        Assert.NotNull(context.Model.FindEntityType(typeof(Masar.Domain.Trip)));
        Assert.NotNull(context.Model.FindEntityType(typeof(Masar.Domain.Ticket)));
    }

    [Fact]
    public async Task MissingConnectionAllowsHealthAndDevelopmentDocumentation()
    {
        using var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
            builder.UseEnvironment("Development").UseSetting("ConnectionStrings:DefaultConnection", ""));
        using var client = factory.CreateClient();
        Assert.Equal("Healthy", await client.GetStringAsync("/health"));
        var spec = await client.GetStringAsync("/openapi/v1.json");
        Assert.Contains("\"openapi\"", spec);
        Assert.DoesNotContain("wallet", spec, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("tickets/purchase", spec);
        Assert.Contains("/api/v1/bookings/{id}/pay", spec);
        Assert.Contains("/api/v1/admin/refunds/{id}/mock-refund", spec);
        Assert.Contains("scalar", await client.GetStringAsync("/scalar/v1"), StringComparison.OrdinalIgnoreCase);

        using var scope = factory.Services.CreateScope();
        var error = Assert.Throws<InvalidOperationException>(() => scope.ServiceProvider.GetRequiredService<AppDbContext>());
        Assert.Contains("DefaultConnection", error.Message);
    }
}
