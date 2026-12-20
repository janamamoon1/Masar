using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Masar.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ConfirmTicketPolicies : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropCheckConstraint(
                name: "CK_Ticket",
                table: "Tickets");

            migrationBuilder.DropCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "ValidFrom",
                table: "Tickets");

            migrationBuilder.DropColumn(
                name: "ValidUntil",
                table: "Tickets");

            migrationBuilder.DropColumn(
                name: "MinimumMinutesBeforeDeparture",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "MinutesAfterBoarding",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "MinutesBeforeBoarding",
                table: "SystemSettings");

            migrationBuilder.AddColumn<string>(
                name: "FullName",
                table: "Students",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Name",
                table: "Routes",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Name",
                table: "Buses",
                type: "text",
                nullable: true);

            migrationBuilder.AddCheckConstraint(
                name: "CK_Ticket",
                table: "Tickets",
                sql: "\"BoardingRouteStopId\" <> \"AlightingRouteStopId\" AND \"Fare\" > 0");

            migrationBuilder.AddCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings",
                sql: "\"Id\" = 1 AND \"CancellationWindowMinutes\" >= 0");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropCheckConstraint(
                name: "CK_Ticket",
                table: "Tickets");

            migrationBuilder.DropCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings");

            migrationBuilder.DropColumn(
                name: "FullName",
                table: "Students");

            migrationBuilder.DropColumn(
                name: "Name",
                table: "Routes");

            migrationBuilder.DropColumn(
                name: "Name",
                table: "Buses");

            migrationBuilder.AddColumn<DateTimeOffset>(
                name: "ValidFrom",
                table: "Tickets",
                type: "timestamp with time zone",
                nullable: false,
                defaultValue: new DateTimeOffset(new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)));

            migrationBuilder.AddColumn<DateTimeOffset>(
                name: "ValidUntil",
                table: "Tickets",
                type: "timestamp with time zone",
                nullable: false,
                defaultValue: new DateTimeOffset(new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)));

            migrationBuilder.AddColumn<int>(
                name: "MinimumMinutesBeforeDeparture",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "MinutesAfterBoarding",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "MinutesBeforeBoarding",
                table: "SystemSettings",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.UpdateData(
                table: "SystemSettings",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "MinimumMinutesBeforeDeparture", "MinutesAfterBoarding", "MinutesBeforeBoarding" },
                values: new object[] { 0, 30, 30 });

            // Reconstruct the former default windows for tickets issued under either schema.
            migrationBuilder.Sql("""
                UPDATE "Tickets" AS t
                SET "ValidFrom" = trip."DepartureAt" + (s."ArrivalOffsetMinutes" - 30) * interval '1 minute',
                    "ValidUntil" = trip."DepartureAt" + (s."ArrivalOffsetMinutes" + 30) * interval '1 minute'
                FROM "Trips" AS trip, "RouteStops" AS s
                WHERE trip."Id" = t."TripId" AND s."Id" = t."BoardingRouteStopId"
                """);

            migrationBuilder.AddCheckConstraint(
                name: "CK_Ticket",
                table: "Tickets",
                sql: "\"BoardingRouteStopId\" <> \"AlightingRouteStopId\" AND \"Fare\" > 0 AND \"ValidFrom\" <= \"ValidUntil\"");

            migrationBuilder.AddCheckConstraint(
                name: "CK_Settings",
                table: "SystemSettings",
                sql: "\"Id\" = 1 AND \"CancellationWindowMinutes\" >= 0 AND \"MinimumMinutesBeforeDeparture\" >= 0\nAND \"MinutesBeforeBoarding\" >= 0 AND \"MinutesAfterBoarding\" >= 0");
        }
    }
}
