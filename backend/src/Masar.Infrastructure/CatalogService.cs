using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace Masar.Infrastructure;

public sealed class CatalogService(AppDbContext db)
{
    public Task<List<UniversityView>> Universities(bool activeOnly, CancellationToken ct) =>
        db.Universities.AsNoTracking().Where(u => !activeOnly || u.IsActive)
            .OrderBy(u => u.Name).ThenBy(u => u.Id)
            .Select(u => new UniversityView(u.Id, u.Name, u.IsActive)).ToListAsync(ct);

    public Task<List<CityView>> Cities(bool activeOnly, CancellationToken ct) =>
        db.Cities.AsNoTracking().Where(c => !activeOnly || c.IsActive)
            .OrderBy(c => c.Name).ThenBy(c => c.Id)
            .Select(c => new CityView(c.Id, c.Name, c.IsActive)).ToListAsync(ct);

    public Task<List<StopView>> Stops(bool activeOnly, CancellationToken ct) =>
        db.Stops.AsNoTracking().Where(s => !activeOnly || (s.IsActive &&
                db.Cities.Any(c => c.Id == s.CityId && c.IsActive) &&
                (s.UniversityId == null || db.Universities.Any(u => u.Id == s.UniversityId && u.IsActive))))
            .OrderBy(s => s.Name).ThenBy(s => s.Id)
            .Select(s => new StopView(s.Id, s.Name, s.CityId, s.UniversityId, s.Latitude, s.Longitude, s.IsActive))
            .ToListAsync(ct);

    public async Task EnsureStudent(int userId, CancellationToken ct)
    {
        if (!await db.Students.AnyAsync(s => s.UserId == userId, ct))
            throw new RuleException("StudentRequired", ErrorKind.Forbidden);
    }

    public async Task<UniversityView> UniversityDetails(int id, CancellationToken ct) =>
        View(await FindUniversity(id, ct));

    public async Task<CityView> CityDetails(int id, CancellationToken ct) =>
        View(await FindCity(id, ct));

    public async Task<StopView> StopDetails(int id, CancellationToken ct) =>
        View(await FindStop(id, ct));

    public async Task<UniversityView> SaveUniversity(int? id, CatalogNameRequest request, CancellationToken ct)
    {
        var name = ValidateName(request.Name);
        var university = id is int key ? await FindUniversity(key, ct) : new University { Name = name };
        if (id == null)
            db.Universities.Add(university);
        university.Name = name;
        university.IsActive = request.IsActive;
        await Save(ct);
        return View(university);
    }

    public async Task<CityView> SaveCity(int? id, CatalogNameRequest request, CancellationToken ct)
    {
        var name = ValidateName(request.Name);
        var city = id is int key ? await FindCity(key, ct) : new City { Name = name };
        if (id == null)
            db.Cities.Add(city);
        city.Name = name;
        city.IsActive = request.IsActive;
        await Save(ct);
        return View(city);
    }

    public async Task<StopView> SaveStop(int? id, StopRequest request, CancellationToken ct)
    {
        var name = ValidateName(request.Name);
        ValidateCoordinates(request);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        // Hold parent row locks through the write so concurrent deactivation cannot
        // invalidate the active-parent check. Always lock city before university.
        var city = await db.Cities.FromSql($"""SELECT * FROM "Cities" WHERE "Id" = {request.CityId} FOR SHARE""")
            .AsNoTracking().SingleOrDefaultAsync(ct);
        if (city == null || (request.IsActive && !city.IsActive))
            throw new RuleException("InvalidCity", ErrorKind.Invalid);
        if (request.UniversityId is int universityId)
        {
            var university = await db.Universities.FromSql($"""SELECT * FROM "Universities" WHERE "Id" = {universityId} FOR SHARE""")
                .AsNoTracking().SingleOrDefaultAsync(ct);
            if (university == null || (request.IsActive && !university.IsActive))
                throw new RuleException("InvalidUniversity", ErrorKind.Invalid);
        }

        Stop stop;
        if (id is int key)
        {
            stop = await db.Stops.FromSql($"""SELECT * FROM "Stops" WHERE "Id" = {key} FOR UPDATE""")
                .SingleOrDefaultAsync(ct) ?? throw new RuleException("StopNotFound", ErrorKind.Missing);
            if ((stop.CityId != request.CityId || stop.UniversityId != request.UniversityId) &&
                await db.RouteStops.AnyAsync(s => s.StopId == key, ct))
                throw new RuleException("StopAlreadyReferenced");
        }
        else
        {
            stop = new Stop { Name = name, CityId = request.CityId };
            db.Stops.Add(stop);
        }

        stop.Name = name;
        stop.CityId = request.CityId;
        stop.UniversityId = request.UniversityId;
        stop.Latitude = request.Latitude;
        stop.Longitude = request.Longitude;
        stop.IsActive = request.IsActive;
        await Save(ct);
        await tx.CommitAsync(ct);
        return View(stop);
    }

    public async Task DeactivateUniversity(int id, CancellationToken ct)
    {
        (await FindUniversity(id, ct)).IsActive = false;
        await Save(ct);
    }

    public async Task DeactivateCity(int id, CancellationToken ct)
    {
        (await FindCity(id, ct)).IsActive = false;
        await Save(ct);
    }

    public async Task DeactivateStop(int id, CancellationToken ct)
    {
        (await FindStop(id, ct)).IsActive = false;
        await Save(ct);
    }

    private async Task<University> FindUniversity(int id, CancellationToken ct) =>
        await db.Universities.SingleOrDefaultAsync(u => u.Id == id, ct)
            ?? throw new RuleException("UniversityNotFound", ErrorKind.Missing);

    private async Task<City> FindCity(int id, CancellationToken ct) =>
        await db.Cities.SingleOrDefaultAsync(c => c.Id == id, ct)
            ?? throw new RuleException("CityNotFound", ErrorKind.Missing);

    private async Task<Stop> FindStop(int id, CancellationToken ct) =>
        await db.Stops.SingleOrDefaultAsync(s => s.Id == id, ct)
            ?? throw new RuleException("StopNotFound", ErrorKind.Missing);

    private static string ValidateName(string? name)
    {
        var normalized = string.Join(" ", (name ?? "").Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        if (normalized.Length is 0 or > 200 || normalized.Any(char.IsControl))
            throw new RuleException("InvalidCatalogName", ErrorKind.Invalid);
        return normalized;
    }

    private static void ValidateCoordinates(StopRequest request)
    {
        if (request.Latitude.HasValue != request.Longitude.HasValue ||
            (request.Latitude is double lat && (!double.IsFinite(lat) || lat is < -90 or > 90)) ||
            (request.Longitude is double lon && (!double.IsFinite(lon) || lon is < -180 or > 180)))
            throw new RuleException("InvalidCoordinates", ErrorKind.Invalid);
    }

    private async Task Save(CancellationToken ct)
    {
        try
        {
            await db.SaveChangesAsync(ct);
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
            { SqlState: PostgresErrorCodes.UniqueViolation, ConstraintName:
                "IX_Universities_NormalizedName" or "IX_Cities_NormalizedName" or "IX_Stops_CityId_UniversityId_NormalizedName" })
        {
            throw new RuleException("DuplicateCatalogName");
        }
    }

    private static UniversityView View(University u) => new(u.Id, u.Name, u.IsActive);
    private static CityView View(City c) => new(c.Id, c.Name, c.IsActive);
    private static StopView View(Stop s) => new(s.Id, s.Name, s.CityId, s.UniversityId, s.Latitude, s.Longitude, s.IsActive);
}
