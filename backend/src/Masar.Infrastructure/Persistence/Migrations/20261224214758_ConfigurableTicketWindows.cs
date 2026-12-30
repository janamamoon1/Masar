using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Masar.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ConfigurableTicketWindows : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings");

            migrationBuilder.DropCheckConstraint(
                name: "CK_Booking",
                table: "Bookings");

            migrationBuilder.AddColumn<int>(
                name: "CancellationLeadMinutes",
                table: "Tickets",
                type: "integer",
                nullable: false,
                defaultValue: 120);

            migrationBuilder.AddColumn<int>(
                name: "QrClosingMinutes",
                table: "Tickets",
                type: "integer",
                nullable: false,
                defaultValue: 30);

            migrationBuilder.AddColumn<int>(
                name: "QrOpeningMinutes",
                table: "Tickets",
                type: "integer",
                nullable: false,
                defaultValue: 60);

            migrationBuilder.AddColumn<int>(
                name: "CancellationLeadMinutes",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "HoldMinutes",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "QrClosingMinutes",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "QrOpeningMinutes",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "SalesLeadMinutes",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "SalesLeadMinutes",
                table: "Bookings",
                type: "integer",
                nullable: false,
                defaultValue: 30);

            migrationBuilder.UpdateData(
                table: "SystemSettings",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CancellationLeadMinutes", "HoldMinutes", "QrClosingMinutes", "QrOpeningMinutes", "SalesLeadMinutes" },
                values: new object[] { 120, 10, 30, 60, 30 });

            migrationBuilder.AddCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings",
                sql: "\"Id\" = 1 AND \"CancellationWindowMinutes\" >= 0 AND \"HoldMinutes\" > 0 AND\n\"SalesLeadMinutes\" >= 0 AND \"CancellationLeadMinutes\" >= 0 AND\n\"QrOpeningMinutes\" >= 0 AND \"QrClosingMinutes\" >= 0 AND (\"QrOpeningMinutes\" > 0 OR \"QrClosingMinutes\" > 0)");

            migrationBuilder.AddCheckConstraint(
                name: "CK_Booking",
                table: "Bookings",
                sql: "\"BoardingRouteStopId\" <> \"AlightingRouteStopId\" AND \"Fare\" > 0 AND\n\"ExpiresAt\" > \"CreatedAt\" AND \"SalesLeadMinutes\" >= 0 AND\n(\"PaidAt\" IS NULL OR (\"ReleasedAt\" IS NULL AND \"PaidAt\" >= \"CreatedAt\" AND \"PaidAt\" < \"ExpiresAt\"))");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings");

            migrationBuilder.DropCheckConstraint(
                name: "CK_Booking",
                table: "Bookings");

            migrationBuilder.DropColumn(
                name: "CancellationLeadMinutes",
                table: "Tickets");

            migrationBuilder.DropColumn(
                name: "QrClosingMinutes",
                table: "Tickets");

            migrationBuilder.DropColumn(
                name: "QrOpeningMinutes",
                table: "Tickets");

            migrationBuilder.DropColumn(
                name: "CancellationLeadMinutes",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "HoldMinutes",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "QrClosingMinutes",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "QrOpeningMinutes",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "SalesLeadMinutes",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "SalesLeadMinutes",
                table: "Bookings");

            migrationBuilder.AddCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings",
                sql: "\"Id\" = 1 AND \"CancellationWindowMinutes\" >= 0");

            migrationBuilder.AddCheckConstraint(
                name: "CK_Booking",
                table: "Bookings",
                sql: "\"BoardingRouteStopId\" <> \"AlightingRouteStopId\" AND \"Fare\" > 0 AND\n\"ExpiresAt\" > \"CreatedAt\" AND \"ExpiresAt\" <= \"CreatedAt\" + interval '10 minutes' AND\n(\"PaidAt\" IS NULL OR (\"ReleasedAt\" IS NULL AND \"PaidAt\" >= \"CreatedAt\" AND \"PaidAt\" < \"ExpiresAt\"))");
        }
    }
}
