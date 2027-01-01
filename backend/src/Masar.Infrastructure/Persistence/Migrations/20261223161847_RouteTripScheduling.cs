using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Masar.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class RouteTripScheduling : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Trips_BusId",
                table: "Trips");

            migrationBuilder.DropIndex(
                name: "IX_Trips_RouteId",
                table: "Trips");

            migrationBuilder.AddColumn<DateTimeOffset>(
                name: "ArrivalAt",
                table: "Trips",
                type: "timestamp with time zone",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Routes",
                type: "boolean",
                nullable: false,
                defaultValue: true);

            migrationBuilder.CreateIndex(
                name: "IX_Trips_BusId_DepartureAt",
                table: "Trips",
                columns: new[] { "BusId", "DepartureAt" });

            migrationBuilder.CreateIndex(
                name: "IX_Trips_RouteId_DepartureAt",
                table: "Trips",
                columns: new[] { "RouteId", "DepartureAt" });

            migrationBuilder.AddCheckConstraint(
                name: "CK_Trip_Arrival",
                table: "Trips",
                sql: "\"ArrivalAt\" IS NULL OR \"ArrivalAt\" > \"DepartureAt\"");

            migrationBuilder.CreateIndex(
                name: "IX_RouteStops_RouteId_StopId",
                table: "RouteStops",
                columns: new[] { "RouteId", "StopId" },
                unique: true);

            migrationBuilder.AddCheckConstraint(
                name: "CK_Route_Direction",
                table: "Routes",
                sql: "\"Direction\" IN ('Outbound','Return')");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Trips_BusId_DepartureAt",
                table: "Trips");

            migrationBuilder.DropIndex(
                name: "IX_Trips_RouteId_DepartureAt",
                table: "Trips");

            migrationBuilder.DropCheckConstraint(
                name: "CK_Trip_Arrival",
                table: "Trips");

            migrationBuilder.DropIndex(
                name: "IX_RouteStops_RouteId_StopId",
                table: "RouteStops");

            migrationBuilder.DropCheckConstraint(
                name: "CK_Route_Direction",
                table: "Routes");

            migrationBuilder.DropColumn(
                name: "ArrivalAt",
                table: "Trips");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Routes");

            migrationBuilder.CreateIndex(
                name: "IX_Trips_BusId",
                table: "Trips",
                column: "BusId");

            migrationBuilder.CreateIndex(
                name: "IX_Trips_RouteId",
                table: "Trips",
                column: "RouteId");
        }
    }
}
