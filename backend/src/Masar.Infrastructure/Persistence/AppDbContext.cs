using Masar.Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure.Persistence;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options)
    : IdentityDbContext<IdentityUser<int>, IdentityRole<int>, int>(options)
{
    public DbSet<Student> Students => Set<Student>();
    public DbSet<University> Universities => Set<University>();
    public DbSet<City> Cities => Set<City>();
    public DbSet<Stop> Stops => Set<Stop>();
    public DbSet<Route> Routes => Set<Route>();
    public DbSet<RouteStop> RouteStops => Set<RouteStop>();
    public DbSet<Trip> Trips => Set<Trip>();
    public DbSet<Bus> Buses => Set<Bus>();
    public DbSet<BusMember> BusMembers => Set<BusMember>();
    public DbSet<TripStaff> TripStaff => Set<TripStaff>();
    public DbSet<Ticket> Tickets => Set<Ticket>();
    public DbSet<Booking> Bookings => Set<Booking>();
    public DbSet<Refund> Refunds => Set<Refund>();
    public DbSet<Payment> Payments => Set<Payment>();
    public DbSet<Wallet> Wallets => Set<Wallet>();
    public DbSet<WalletTransaction> WalletTransactions => Set<WalletTransaction>();
    public DbSet<TicketScan> TicketScans => Set<TicketScan>();
    public DbSet<SystemSettings> SystemSettings => Set<SystemSettings>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void ConfigureConventions(ModelConfigurationBuilder builder)
    {
        base.ConfigureConventions(builder);
        builder.Properties<decimal>().HavePrecision(18, 2);
        builder.Properties<Enum>().HaveConversion<string>().HaveMaxLength(32);
    }

    protected override void OnModelCreating(ModelBuilder model)
    {
        base.OnModelCreating(model);
        model.UseIdentityByDefaultColumns();
        var user = model.Entity<IdentityUser<int>>();
        user.ToTable("Users");
        user.Property<bool>("IsActive").HasDefaultValue(true);
        user.HasIndex(u => u.NormalizedEmail).IsUnique();
        model.ConfigureTransport();
        model.ConfigureTicketing();

        foreach (var type in model.Model.GetEntityTypes().Where(t => t.ClrType.Namespace == typeof(Trip).Namespace))
            foreach (var key in type.GetForeignKeys())
                key.DeleteBehavior = DeleteBehavior.Restrict;
    }
}
