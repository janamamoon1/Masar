using System.Net;
using System.Net.Http.Json;
using Masar.Application;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Xunit;

namespace Masar.IntegrationTests;

public sealed partial class TransportTests
{
    [PostgresFact]
    public async Task CatalogCrudAndVisibilityPreserveReferences()
    {
        using var admin = await Login(owner);
        using var student = await Login(alice);
        using var anonymous = factory.CreateClient();
        anonymous.BaseAddress = new Uri("https://localhost/api/v1/");

        var university = await Create<UniversityView>(admin, "admin/universities", new CatalogNameRequest("  New   University  "));
        var city = await Create<CityView>(admin, "admin/cities", new CatalogNameRequest("New City"));
        var request = new StopRequest("New Stop", city.Id, university.Id, 32.123456, 35.123456);
        var stop = await Create<StopView>(admin, "admin/stops", request);
        Assert.Equal("New University", university.Name);
        Assert.Equal(request.Latitude, stop.Latitude);
        Assert.Equal(request.Longitude, stop.Longitude);
        Assert.Equal(university, await admin.GetFromJsonAsync<UniversityView>($"admin/universities/{university.Id}"));
        Assert.Equal(city, await admin.GetFromJsonAsync<CityView>($"admin/cities/{city.Id}"));
        Assert.Equal(stop, await admin.GetFromJsonAsync<StopView>($"admin/stops/{stop.Id}"));

        var uPath = $"admin/universities/{university.Id}";
        var cPath = $"admin/cities/{city.Id}";
        var sPath = $"admin/stops/{stop.Id}";
        (await admin.PutAsJsonAsync(uPath, new CatalogNameRequest("Renamed University"))).EnsureSuccessStatusCode();
        (await admin.PutAsJsonAsync(cPath, new CatalogNameRequest("Renamed City"))).EnsureSuccessStatusCode();
        (await admin.PutAsJsonAsync(sPath, request with { Name = "Renamed Stop" })).EnsureSuccessStatusCode();
        Assert.Contains((await anonymous.GetFromJsonAsync<List<UniversityView>>("catalog/universities"))!,
            u => u.Id == university.Id && u.Name == "Renamed University");
        Assert.Contains((await student.GetFromJsonAsync<List<CityView>>("catalog/cities"))!,
            c => c.Id == city.Id && c.Name == "Renamed City");
        Assert.Contains((await student.GetFromJsonAsync<List<StopView>>("catalog/stops"))!,
            s => s.Id == stop.Id && s.Name == "Renamed Stop");

        Assert.Equal(HttpStatusCode.NoContent, (await admin.DeleteAsync(uPath)).StatusCode);
        Assert.DoesNotContain((await anonymous.GetFromJsonAsync<List<UniversityView>>("catalog/universities"))!, u => u.Id == university.Id);
        Assert.DoesNotContain((await student.GetFromJsonAsync<List<StopView>>("catalog/stops"))!, s => s.Id == stop.Id);
        Assert.True((await admin.GetFromJsonAsync<StopView>(sPath))!.IsActive);
        (await admin.PutAsJsonAsync(uPath, new CatalogNameRequest("Renamed University"))).EnsureSuccessStatusCode();
        Assert.Contains((await student.GetFromJsonAsync<List<StopView>>("catalog/stops"))!, s => s.Id == stop.Id);

        Assert.Equal(HttpStatusCode.NoContent, (await admin.DeleteAsync(cPath)).StatusCode);
        Assert.DoesNotContain((await student.GetFromJsonAsync<List<CityView>>("catalog/cities"))!, c => c.Id == city.Id);
        Assert.DoesNotContain((await student.GetFromJsonAsync<List<StopView>>("catalog/stops"))!, s => s.Id == stop.Id);
        (await admin.PutAsJsonAsync(cPath, new CatalogNameRequest("Renamed City"))).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.NoContent, (await admin.DeleteAsync(sPath)).StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, (await admin.DeleteAsync(sPath)).StatusCode);
        Assert.DoesNotContain((await student.GetFromJsonAsync<List<StopView>>("catalog/stops"))!, s => s.Id == stop.Id);
        Assert.Contains((await admin.GetFromJsonAsync<List<StopView>>("admin/stops"))!, s => s.Id == stop.Id && !s.IsActive);

        // The original catalog is referenced by students and routes; its rows remain intact.
        var originalUniversity = await Run<AppDbContext, int>(db => db.Students.Select(s => s.UniversityId).Distinct().SingleAsync());
        var originalStop = await Run<AppDbContext, int>(db => db.RouteStops.Where(s => s.Id == campus).Select(s => s.StopId).SingleAsync());
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PutAsJsonAsync($"admin/stops/{originalStop}", request)).StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, (await admin.DeleteAsync($"admin/universities/{originalUniversity}")).StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, (await admin.DeleteAsync($"admin/stops/{originalStop}")).StatusCode);
        Assert.Equal(originalStop, await Run<AppDbContext, int>(db => db.RouteStops.Where(s => s.Id == campus).Select(s => s.StopId).SingleAsync()));
        Assert.Equal(originalUniversity, await Run<AppDbContext, int>(db => db.Students.Select(s => s.UniversityId).Distinct().SingleAsync()));
    }

    [PostgresFact]
    public async Task CatalogValidationDuplicatesAndMissingRecordsReturnExpectedStatus()
    {
        using var admin = await Login(owner);
        var city = await Create<CityView>(admin, "admin/cities", new CatalogNameRequest("North City"));
        var university = await Create<UniversityView>(admin, "admin/universities", new CatalogNameRequest("New University", false));
        Assert.False(university.IsActive);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/cities", new CatalogNameRequest("   "))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/universities", new CatalogNameRequest(new string('x', 201)))).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync("admin/cities", new CatalogNameRequest(" NORTH   CITY "))).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync("admin/universities", new CatalogNameRequest("new university"))).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await admin.GetAsync("admin/cities/2147483647")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await admin.DeleteAsync("admin/universities/2147483647")).StatusCode);

        var request = new StopRequest("Main Stop", city.Id);
        foreach (var invalid in new[]
        {
            request with { CityId = 2147483647 },
            request with { UniversityId = 2147483647 },
            request with { UniversityId = university.Id },
            request with { Latitude = 90.01, Longitude = 10 },
            request with { Latitude = 0, Longitude = -180.01 },
            request with { Latitude = 32 },
            request with { Longitude = 35 },
            request with { Name = "" }
        })
            Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/stops", invalid)).StatusCode);

        var stop = await Create<StopView>(admin, "admin/stops", request);
        Assert.Null(stop.Latitude);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync("admin/stops", request with { Name = " MAIN  STOP " })).StatusCode);
        var otherCity = await Create<CityView>(admin, "admin/cities", new CatalogNameRequest("Other City"));
        var otherStop = await Create<StopView>(admin, "admin/stops", request with { CityId = otherCity.Id, Latitude = -90, Longitude = 180 });
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PutAsJsonAsync($"admin/stops/{otherStop.Id}", request)).StatusCode);
        (await admin.DeleteAsync($"admin/stops/{stop.Id}")).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync("admin/stops", request)).StatusCode);
        (await admin.DeleteAsync($"admin/cities/{city.Id}")).EnsureSuccessStatusCode();
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("admin/stops", request with { Name = "Another Stop" })).StatusCode);
    }

    [PostgresFact]
    public async Task CatalogAccessUsesExistingIdentityAndAdminRole()
    {
        using var anonymous = factory.CreateClient();
        anonymous.BaseAddress = new Uri("https://localhost/api/v1/");
        using var student = await Login(alice);
        using var admin = await Login(owner);
        Assert.NotEmpty((await anonymous.GetFromJsonAsync<List<UniversityView>>("catalog/universities"))!);
        foreach (var path in new[] { "catalog/cities", "catalog/stops" })
        {
            Assert.Equal(HttpStatusCode.Unauthorized, (await anonymous.GetAsync(path)).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await student.GetAsync(path)).StatusCode);
            Assert.Equal(HttpStatusCode.Forbidden, (await admin.GetAsync(path)).StatusCode);
        }
        foreach (var path in new[] { "admin/universities", "admin/cities", "admin/stops" })
        {
            Assert.Equal(HttpStatusCode.Unauthorized, (await anonymous.GetAsync(path)).StatusCode);
            Assert.Equal(HttpStatusCode.Forbidden, (await student.GetAsync(path)).StatusCode);
            Assert.Equal(HttpStatusCode.Forbidden, (await student.GetAsync($"{path}/1")).StatusCode);
            Assert.Equal(HttpStatusCode.Forbidden, (await student.PostAsJsonAsync(path, new { name = "Forbidden", cityId = 1 })).StatusCode);
            Assert.Equal(HttpStatusCode.Forbidden, (await student.PutAsJsonAsync($"{path}/1", new { name = "Forbidden", cityId = 1 })).StatusCode);
            Assert.Equal(HttpStatusCode.Forbidden, (await student.DeleteAsync($"{path}/1")).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await admin.GetAsync(path)).StatusCode);
        }
    }

    [PostgresFact]
    public async Task CatalogMigrationUpgradesExistingRowsWithoutChangingIds()
    {
        await Run<AppDbContext, bool>(async db =>
        {
            var migrator = db.Database.GetService<IMigrator>();
            var universities = await db.Universities.Select(u => u.Id).Order().ToArrayAsync();
            var cities = await db.Cities.Select(c => c.Id).Order().ToArrayAsync();
            var stops = await db.Stops.Select(s => s.Id).Order().ToArrayAsync();
            // This fixture has its own disposable schema; restore the previous
            // migration, then upgrade with the existing referenced records.
            await migrator.MigrateAsync("20261222164117_InitialCreate");
            await migrator.MigrateAsync();
            Assert.Equal(universities, await db.Universities.Where(u => u.IsActive).Select(u => u.Id).Order().ToArrayAsync());
            Assert.Equal(cities, await db.Cities.Where(c => c.IsActive).Select(c => c.Id).Order().ToArrayAsync());
            Assert.Equal(stops, await db.Stops.Where(s => s.IsActive && s.Latitude == null && s.Longitude == null)
                .Select(s => s.Id).Order().ToArrayAsync());
            Assert.Equal(6, await db.RouteStops.CountAsync());
            Assert.Equal(2, await db.Students.CountAsync());
            Assert.False(db.Database.HasPendingModelChanges());
            return true;
        });
    }

    [PostgresFact]
    public async Task ConcurrentCatalogCreatesCannotBypassDuplicateConstraint()
    {
        using var admin = await Login(owner);
        var results = await Task.WhenAll(
            admin.PostAsJsonAsync("admin/cities", new CatalogNameRequest("Concurrent City")),
            admin.PostAsJsonAsync("admin/cities", new CatalogNameRequest(" concurrent   city ")));
        Assert.Contains(results, r => r.StatusCode == HttpStatusCode.Created);
        Assert.Contains(results, r => r.StatusCode == HttpStatusCode.Conflict);
    }

    private static async Task<T> Create<T>(HttpClient client, string path, object request)
    {
        using var response = await client.PostAsJsonAsync(path, request);
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        Assert.NotNull(response.Headers.Location);
        return (await response.Content.ReadFromJsonAsync<T>())!;
    }
}
