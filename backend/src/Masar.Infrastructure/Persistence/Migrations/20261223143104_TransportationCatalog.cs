using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Masar.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class TransportationCatalog : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Stops_CityId",
                table: "Stops");

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Universities",
                type: "boolean",
                nullable: false,
                defaultValue: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Stops",
                type: "boolean",
                nullable: false,
                defaultValue: true);

            migrationBuilder.AddColumn<double>(
                name: "Latitude",
                table: "Stops",
                type: "double precision",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "Longitude",
                table: "Stops",
                type: "double precision",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Cities",
                type: "boolean",
                nullable: false,
                defaultValue: true);

            migrationBuilder.AddColumn<string>(
                name: "NormalizedName",
                table: "Universities",
                type: "text",
                nullable: true,
                computedColumnSql: "lower(btrim(regexp_replace(\"Name\", '[[:space:]]+', ' ', 'g')))",
                stored: true);

            migrationBuilder.AddColumn<string>(
                name: "NormalizedName",
                table: "Stops",
                type: "text",
                nullable: true,
                computedColumnSql: "lower(btrim(regexp_replace(\"Name\", '[[:space:]]+', ' ', 'g')))",
                stored: true);

            migrationBuilder.AddColumn<string>(
                name: "NormalizedName",
                table: "Cities",
                type: "text",
                nullable: true,
                computedColumnSql: "lower(btrim(regexp_replace(\"Name\", '[[:space:]]+', ' ', 'g')))",
                stored: true);

            migrationBuilder.CreateIndex(
                name: "IX_Universities_NormalizedName",
                table: "Universities",
                column: "NormalizedName",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Stops_CityId_UniversityId_NormalizedName",
                table: "Stops",
                columns: new[] { "CityId", "UniversityId", "NormalizedName" },
                unique: true)
                .Annotation("Npgsql:NullsDistinct", false);

            migrationBuilder.AddCheckConstraint(
                name: "CK_Stop_Coordinates",
                table: "Stops",
                sql: "(\"Latitude\" IS NULL AND \"Longitude\" IS NULL) OR\n(\"Latitude\" IS NOT NULL AND \"Longitude\" IS NOT NULL AND\n \"Latitude\" BETWEEN -90 AND 90 AND \"Longitude\" BETWEEN -180 AND 180)");

            migrationBuilder.CreateIndex(
                name: "IX_Cities_NormalizedName",
                table: "Cities",
                column: "NormalizedName",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Universities_NormalizedName",
                table: "Universities");

            migrationBuilder.DropIndex(
                name: "IX_Stops_CityId_UniversityId_NormalizedName",
                table: "Stops");

            migrationBuilder.DropCheckConstraint(
                name: "CK_Stop_Coordinates",
                table: "Stops");

            migrationBuilder.DropIndex(
                name: "IX_Cities_NormalizedName",
                table: "Cities");

            migrationBuilder.DropColumn(
                name: "NormalizedName",
                table: "Universities");

            migrationBuilder.DropColumn(
                name: "NormalizedName",
                table: "Stops");

            migrationBuilder.DropColumn(
                name: "NormalizedName",
                table: "Cities");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Universities");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Stops");

            migrationBuilder.DropColumn(
                name: "Latitude",
                table: "Stops");

            migrationBuilder.DropColumn(
                name: "Longitude",
                table: "Stops");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Cities");

            migrationBuilder.CreateIndex(
                name: "IX_Stops_CityId",
                table: "Stops",
                column: "CityId");
        }
    }
}
