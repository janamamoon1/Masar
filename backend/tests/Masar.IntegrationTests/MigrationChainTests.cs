using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql;
using Xunit;

namespace Masar.IntegrationTests;

public sealed class MigrationChainTests
{
    [PostgresFact]
    public async Task IntegerBaselineUpgradesInPlaceWithPaidUsedTicketAndHistoricalLedger()
    {
        var schema = $"masar_history_{Guid.NewGuid():N}";
        var config = new NpgsqlConnectionStringBuilder(Environment.GetEnvironmentVariable("MASAR_TEST_CONNECTION"))
        {
            Pooling = false, SearchPath = schema
        };
        await using var connection = new NpgsqlConnection(config.ConnectionString);
        await connection.OpenAsync();
        await new NpgsqlCommand($"CREATE SCHEMA {schema}", connection).ExecuteNonQueryAsync();
        try
        {
            await using var db = new AppDbContext(new DbContextOptionsBuilder<AppDbContext>()
                .UseNpgsql(config.ConnectionString).Options);
            await db.Database.GetService<IMigrator>().MigrateAsync("20261222164117_InitialCreate");
            // Use the original schema and generated IDs, never the current entity model for the insert.
            await db.Database.ExecuteSqlRawAsync("""
                INSERT INTO "Users" ("EmailConfirmed","PhoneNumberConfirmed","TwoFactorEnabled","LockoutEnabled","AccessFailedCount")
                  VALUES (false,false,false,false,0),(false,false,false,false,0);
                INSERT INTO "Universities" ("Name") VALUES ('Campus');
                INSERT INTO "Cities" ("Name") VALUES ('Town');
                INSERT INTO "Stops" ("Name","CityId","UniversityId") VALUES ('Market',1,NULL),('Gate',1,1);
                INSERT INTO "Students" ("UserId","UniversityId") VALUES (1,1);
                INSERT INTO "Buses" ("OwnerId","PlateNumber","Capacity","IsActive") VALUES (2,'LEGACY',20,true);
                INSERT INTO "Routes" ("Name","UniversityId","Direction") VALUES ('Historical',1,'Outbound');
                INSERT INTO "RouteStops" ("RouteId","StopId","StopOrder","ArrivalOffsetMinutes") VALUES (1,1,0,0),(1,2,1,20);
                INSERT INTO "Trips" ("BusId","RouteId","DepartureAt","Capacity","Fare","OccupiedSeats","Status")
                  VALUES (1,1,now(),20,7.50,1,'Completed');
                INSERT INTO "Payments" ("StudentId","TripId","BoardingRouteStopId","AlightingRouteStopId",
                    "IdempotencyKey","Method","Amount","CreatedAt","Status")
                  VALUES (1,1,1,2,'historical','InternalWallet',7.50,now(),'Succeeded');
                INSERT INTO "Wallets" ("StudentId","Balance") VALUES (1,12.50);
                INSERT INTO "WalletTransactions" ("StudentId","PaymentId","Kind","Amount","BalanceAfter","CreatedAt")
                  VALUES (1,1,'Purchase',7.50,12.50,now());
                INSERT INTO "Tickets" ("StudentId","TripId","BoardingRouteStopId","AlightingRouteStopId",
                    "PaymentId","Fare","IssuedAt","TokenHash","ProtectedToken","Status","UsedAt")
                  VALUES (1,1,1,2,1,7.50,now(),'historical-hash','historical-protected','Used',now());
                INSERT INTO "TicketScans" ("TicketId","TripId","StaffId","Result","ScannedAt") VALUES (1,1,2,'Valid',now());
                """);
            await db.Database.MigrateAsync();
            Assert.Equal(db.Database.GetMigrations(), await db.Database.GetAppliedMigrationsAsync());
            Assert.False(db.Database.HasPendingModelChanges());
            var payment = await db.Payments.SingleAsync();
            Assert.Null(payment.BookingId);
            Assert.Equal((1, PaymentMethod.InternalWallet, 7.50m, PaymentStatus.Succeeded),
                (payment.Id, payment.Method, payment.Amount, payment.Status));
            var ticket = await db.Tickets.SingleAsync();
            Assert.Equal((1, payment.Id, TicketStatus.Used, "historical-protected"),
                (ticket.Id, ticket.PaymentId, ticket.Status, ticket.ProtectedToken));
            Assert.Equal((120, 60, 30), (ticket.CancellationLeadMinutes, ticket.QrOpeningMinutes, ticket.QrClosingMinutes));
            Assert.Null((await db.Trips.SingleAsync()).ArrivalAt);
            var entry = await db.WalletTransactions.SingleAsync();
            Assert.Equal((1, payment.Id, 7.50m, 12.50m), (entry.Id, entry.PaymentId, entry.Amount, entry.BalanceAfter));
            Assert.Equal(entry.BalanceAfter, (await db.Wallets.SingleAsync()).Balance);
            Assert.Equal(ticket.Id, (await db.TicketScans.SingleAsync()).TicketId);
            Assert.False(await db.Refunds.AnyAsync());
            Assert.False(await db.Bookings.AnyAsync());
        }
        finally
        {
            await new NpgsqlCommand($"DROP SCHEMA {schema} CASCADE", connection).ExecuteNonQueryAsync();
        }
    }
}
