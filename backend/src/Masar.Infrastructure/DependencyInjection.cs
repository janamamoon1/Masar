using Masar.Application;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Masar.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration,
        bool allowSimulation = false)
    {
        services.AddSingleton(TimeProvider.System);
        services.AddSingleton(new FinancialSimulation(allowSimulation));
        services.AddSingleton<IPaymentProvider>(sp => new MockPaymentProvider(
            bool.TryParse(configuration["MockPayment:Decline"], out var decline) && decline,
            sp.GetRequiredService<FinancialSimulation>()));
        services.AddScoped<FleetService>();
        services.AddScoped<CatalogService>();
        services.AddScoped<RouteService>();
        services.AddScoped<TripSchedulingService>();
        services.AddScoped<TicketService>();
        services.AddScoped<UserService>();
        services.AddScoped<AdministrationService>();
        services.AddScoped<TripOperations>();
        return services.AddDbContext<AppDbContext>(options =>
        {
            var connectionString = configuration.GetConnectionString("DefaultConnection");
            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new InvalidOperationException("ConnectionStrings:DefaultConnection is required for database access.");
            }

            options.UseNpgsql(connectionString);
        });
    }
}
