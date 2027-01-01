using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Api;

internal static class DatabaseConnectionCheck
{
    internal static async Task<int> RunAsync(WebApplication app)
    {
        if (string.IsNullOrWhiteSpace(app.Configuration.GetConnectionString("DefaultConnection")))
        {
            Console.Error.WriteLine("ConnectionStrings:DefaultConnection is missing.");
            return 1;
        }

        try
        {
            await using var scope = app.Services.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            await context.Database.OpenConnectionAsync();
            Console.WriteLine("PostgreSQL connection succeeded.");
            return 0;
        }
        catch (Exception)
        {
            Console.Error.WriteLine("PostgreSQL connection failed. Check DefaultConnection and database availability.");
            return 1;
        }
    }
}
