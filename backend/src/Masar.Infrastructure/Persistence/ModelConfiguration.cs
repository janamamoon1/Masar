using Masar.Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure.Persistence;

internal static class ModelConfiguration
{
    internal static void ConfigureTransport(this ModelBuilder model)
    {
        // PostgreSQL computes the duplicate key for existing and newly written names.
        const string normalizedName = """lower(btrim(regexp_replace("Name", '[[:space:]]+', ' ', 'g')))""";
        var university = model.Entity<University>();
        university.Property(u => u.IsActive).HasDefaultValue(true);
        university.Property<string>("NormalizedName").HasComputedColumnSql(normalizedName, stored: true);
        university.HasIndex("NormalizedName").IsUnique();
        var city = model.Entity<City>();
        city.Property(c => c.IsActive).HasDefaultValue(true);
        city.Property<string>("NormalizedName").HasComputedColumnSql(normalizedName, stored: true);
        city.HasIndex("NormalizedName").IsUnique();
        var catalogStop = model.Entity<Stop>();
        catalogStop.Property(s => s.IsActive).HasDefaultValue(true);
        catalogStop.Property<string>("NormalizedName").HasComputedColumnSql(normalizedName, stored: true);
        catalogStop.HasIndex("CityId", "UniversityId", "NormalizedName").IsUnique().AreNullsDistinct(false);
        catalogStop.ToTable(t => t.HasCheckConstraint("CK_Stop_Coordinates", """
            ("Latitude" IS NULL AND "Longitude" IS NULL) OR
            ("Latitude" IS NOT NULL AND "Longitude" IS NOT NULL AND
             "Latitude" BETWEEN -90 AND 90 AND "Longitude" BETWEEN -180 AND 180)
            """));

        var student = model.Entity<Student>();
        student.HasOne<IdentityUser<int>>().WithOne().HasForeignKey<Student>(s => s.UserId);
        student.HasOne<University>().WithMany().HasForeignKey(s => s.UniversityId);
        model.Entity<Stop>().HasOne<City>().WithMany().HasForeignKey(s => s.CityId);
        model.Entity<Stop>().HasOne<University>().WithMany().HasForeignKey(s => s.UniversityId);
        model.Entity<Route>().HasOne<University>().WithMany().HasForeignKey(r => r.UniversityId);
        model.Entity<Route>().Property(r => r.IsActive).HasDefaultValue(true);
        model.Entity<Route>().ToTable(t => t.HasCheckConstraint("CK_Route_Direction", "\"Direction\" IN ('Outbound','Return')"));
        var stop = model.Entity<RouteStop>();
        stop.HasOne<Route>().WithMany().HasForeignKey(s => s.RouteId);
        stop.HasIndex(s => new { s.RouteId, s.StopOrder }).IsUnique();
        stop.HasIndex(s => new { s.RouteId, s.StopId }).IsUnique();
        stop.ToTable(t => t.HasCheckConstraint("CK_RouteStop_Order", """
            "StopOrder" >= 0 AND "ArrivalOffsetMinutes" >= 0
            """));

        var bus = model.Entity<Bus>();
        bus.HasOne<IdentityUser<int>>().WithMany().HasForeignKey(b => b.OwnerId);
        bus.Property(b => b.PlateNumber).HasMaxLength(32);
        bus.HasIndex(b => b.PlateNumber).IsUnique();
        bus.ToTable(t => t.HasCheckConstraint("CK_Bus", """
            "Capacity" > 0 AND "PlateNumber" <> '' AND "PlateNumber" = upper(trim("PlateNumber"))
            """));

        var member = model.Entity<BusMember>();
        member.HasKey(m => new { m.BusId, m.UserId });
        member.HasOne<Bus>().WithMany().HasForeignKey(m => m.BusId);
        member.HasOne<IdentityUser<int>>().WithMany().HasForeignKey(m => m.UserId);
        var staff = model.Entity<TripStaff>();
        staff.HasKey(s => new { s.TripId, s.UserId });
        staff.HasOne<Trip>().WithMany().HasForeignKey(s => s.TripId);
        staff.HasOne<IdentityUser<int>>().WithMany().HasForeignKey(s => s.UserId);

        model.Entity<Trip>().HasIndex(t => new { t.BusId, t.DepartureAt });
        model.Entity<Trip>().HasIndex(t => new { t.RouteId, t.DepartureAt });
        model.Entity<Trip>().ToTable(t =>
        {
            t.HasCheckConstraint("CK_Trip_Arrival", "\"ArrivalAt\" IS NULL OR \"ArrivalAt\" > \"DepartureAt\"");
            t.HasCheckConstraint("CK_Trip_Capacity", """
                "Capacity" > 0 AND "OccupiedSeats" BETWEEN 0 AND "Capacity" AND "Fare" > 0
                """);
            t.HasCheckConstraint("CK_Trip_Status", """
                ("Status" IN ('Scheduled','InProgress','Completed') AND "CancelledAt" IS NULL)
                OR ("Status" = 'Cancelled' AND "CancelledAt" IS NOT NULL AND "CancellationReason" IS NOT NULL)
                """);
        });
        var audit = model.Entity<AuditLog>();
        audit.HasOne<IdentityUser<int>>().WithMany().HasForeignKey(a => a.ActorId);
        audit.HasOne<IdentityUser<int>>().WithMany().HasForeignKey(a => a.SubjectUserId);
        audit.HasIndex(a => new { a.ResourceId, a.CreatedAt });
    }

    internal static void ConfigureTicketing(this ModelBuilder model)
    {
        var settings = model.Entity<SystemSettings>();
        settings.Property(s => s.Id).ValueGeneratedNever();
        settings.HasData(new SystemSettings());
        settings.ToTable(t => t.HasCheckConstraint("CK_Settings", """
            "Id" = 1 AND "CancellationWindowMinutes" >= 0 AND "HoldMinutes" > 0 AND
            "SalesLeadMinutes" >= 0 AND "CancellationLeadMinutes" >= 0 AND
            "QrOpeningMinutes" >= 0 AND "QrClosingMinutes" >= 0 AND ("QrOpeningMinutes" > 0 OR "QrClosingMinutes" > 0)
            """));

        var booking = model.Entity<Booking>();
        booking.Property(b => b.SalesLeadMinutes).HasDefaultValue(SystemSettings.DefaultSalesLead).HasSentinel(-1);
        booking.HasOne<Student>().WithMany().HasForeignKey(b => b.StudentId);
        booking.HasOne<Trip>().WithMany().HasForeignKey(b => b.TripId);
        booking.HasOne<RouteStop>().WithMany().HasForeignKey(b => b.BoardingRouteStopId);
        booking.HasOne<RouteStop>().WithMany().HasForeignKey(b => b.AlightingRouteStopId);
        booking.HasIndex(b => new { b.TripId, b.ExpiresAt })
            .HasFilter("\"PaidAt\" IS NULL AND \"ReleasedAt\" IS NULL");
        booking.ToTable(t => t.HasCheckConstraint("CK_Booking", """
            "BoardingRouteStopId" <> "AlightingRouteStopId" AND "Fare" > 0 AND
            "ExpiresAt" > "CreatedAt" AND "SalesLeadMinutes" >= 0 AND
            ("PaidAt" IS NULL OR ("ReleasedAt" IS NULL AND "PaidAt" >= "CreatedAt" AND "PaidAt" < "ExpiresAt"))
            """));

        var refund = model.Entity<Refund>();
        refund.HasOne(r => r.Payment).WithOne(p => p.Refund).HasForeignKey<Refund>(r => r.PaymentId);
        refund.HasOne<IdentityUser<int>>().WithMany().HasForeignKey(r => r.ProcessedById);
        refund.HasIndex(r => new { r.Status, r.CreatedAt });
        refund.ToTable(t => t.HasCheckConstraint("CK_Refund", """
            "Amount" > 0 AND (
            ("Status" = 'Pending' AND "ProcessedById" IS NULL AND "RefundedAt" IS NULL) OR
            ("Status" = 'Refunded' AND "ProcessedById" IS NOT NULL AND "RefundedAt" IS NOT NULL
                AND "RefundedAt" >= "CreatedAt"))
            """));

        var payment = model.Entity<Payment>();
        payment.HasOne<Booking>().WithMany().HasForeignKey(p => p.BookingId);
        payment.HasIndex(p => p.BookingId).IsUnique().HasFilter("\"Status\" = 'Succeeded'");
        payment.HasOne(p => p.Student).WithMany().HasForeignKey(p => p.StudentId);
        payment.HasOne<Trip>().WithMany().HasForeignKey(p => p.TripId);
        payment.HasOne<RouteStop>().WithMany().HasForeignKey(p => p.BoardingRouteStopId);
        payment.HasOne<RouteStop>().WithMany().HasForeignKey(p => p.AlightingRouteStopId);
        payment.Property(p => p.IdempotencyKey).HasMaxLength(128);
        payment.HasIndex(p => new { p.StudentId, p.IdempotencyKey }).IsUnique();
        payment.HasIndex(p => new { p.StudentId, p.CreatedAt });
        payment.ToTable(t => t.HasCheckConstraint("CK_Payment", """
            "Amount" > 0 AND "Method" IN ('Mock','InternalWallet') AND
            (("Status" = 'Failed' AND "FailureCode" IS NOT NULL AND "RefundedAt" IS NULL)
            OR ("Status" = 'Succeeded' AND "FailureCode" IS NULL AND "RefundedAt" IS NULL)
            OR ("Status" = 'Refunded' AND "FailureCode" IS NULL AND "RefundedAt" IS NOT NULL))
            """));

        var ticket = model.Entity<Ticket>();
        ticket.Property(t => t.CancellationLeadMinutes).HasDefaultValue(SystemSettings.DefaultCancellationLead).HasSentinel(-1);
        ticket.Property(t => t.QrOpeningMinutes).HasDefaultValue(SystemSettings.DefaultQrOpening).HasSentinel(-1);
        ticket.Property(t => t.QrClosingMinutes).HasDefaultValue(SystemSettings.DefaultQrClosing).HasSentinel(-1);
        ticket.HasOne<Student>().WithMany().HasForeignKey(t => t.StudentId);
        ticket.HasOne<Trip>().WithMany().HasForeignKey(t => t.TripId);
        ticket.HasOne<RouteStop>().WithMany().HasForeignKey(t => t.BoardingRouteStopId);
        ticket.HasOne<RouteStop>().WithMany().HasForeignKey(t => t.AlightingRouteStopId);
        ticket.HasOne(t => t.Payment).WithOne(p => p.Ticket).HasForeignKey<Ticket>(t => t.PaymentId);
        ticket.HasIndex(t => new { t.TripId, t.StudentId }).IsUnique().HasFilter("\"Status\" <> 'Cancelled'");
        ticket.HasIndex(t => new { t.StudentId, t.IssuedAt });
        ticket.HasIndex(t => t.TokenHash).IsUnique();
        ticket.ToTable(t =>
        {
            t.HasCheckConstraint("CK_Ticket", """
                "BoardingRouteStopId" <> "AlightingRouteStopId" AND "Fare" > 0
                """);
            t.HasCheckConstraint("CK_Ticket_Status", """
                ("Status" = 'Issued' AND "UsedAt" IS NULL AND "CancelledAt" IS NULL)
                OR ("Status" = 'Used' AND "UsedAt" IS NOT NULL AND "CancelledAt" IS NULL)
                OR ("Status" = 'Cancelled' AND "UsedAt" IS NULL AND "CancelledAt" IS NOT NULL)
                """);
        });

        var wallet = model.Entity<Wallet>();
        wallet.HasKey(w => w.StudentId);
        wallet.Property(w => w.StudentId).ValueGeneratedNever();
        wallet.HasOne<Student>().WithOne().HasForeignKey<Wallet>(w => w.StudentId);
        wallet.ToTable(t => t.HasCheckConstraint("CK_Balance", "\"Balance\" >= 0"));
        var entry = model.Entity<WalletTransaction>();
        entry.HasOne<Wallet>().WithMany().HasForeignKey(e => e.StudentId);
        entry.HasOne<Payment>("Payment").WithMany().HasForeignKey(e => e.PaymentId);
        entry.HasIndex(e => new { e.PaymentId, e.Kind }).IsUnique();
        entry.HasIndex(e => new { e.StudentId, e.CreatedAt });
        entry.ToTable(t => t.HasCheckConstraint("CK_WalletTransaction", """
            "Amount" > 0 AND "BalanceAfter" >= 0 AND "Kind" IN ('Purchase','Refund')
            """));

        var scan = model.Entity<TicketScan>();
        // Preserve historical rejection strings while reading retired results as invalid.
        scan.Property(s => s.Result).HasConversion(
            result => result.ToString(),
            value => ParseScanResult(value));
        scan.HasOne<Ticket>().WithMany().HasForeignKey(s => s.TicketId);
        scan.HasOne<Trip>().WithMany().HasForeignKey(s => s.TripId);
        scan.HasOne<IdentityUser<int>>().WithMany().HasForeignKey(s => s.StaffId);
        scan.HasIndex(s => s.TicketId).IsUnique().HasFilter("\"Result\" = 'Valid'");
        scan.HasIndex(s => new { s.TicketId, s.ScannedAt });
        scan.ToTable(t => t.HasCheckConstraint("CK_ValidScan", """
            "Result" <> 'Valid' OR "TicketId" IS NOT NULL
            """));
    }
    private static ScanResult ParseScanResult(string value) =>
        Enum.TryParse<ScanResult>(value, out var result) ? result : ScanResult.Invalid;
}
