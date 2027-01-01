using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed class RouteService(AppDbContext db, TimeProvider clock)
{
    public Task<Page<RouteSummary>> List(bool activeOnly, int? universityId, Direction? direction,
        int page, int pageSize, CancellationToken ct)
    {
        if (direction.HasValue && !Enum.IsDefined(direction.Value))
            throw new RuleException("InvalidDirection", ErrorKind.Invalid);
        var routes = activeOnly ? db.AvailableRoutes() : db.Routes.AsQueryable();
        return routes.AsNoTracking().Where(r => (!universityId.HasValue || r.UniversityId == universityId) &&
                (!direction.HasValue || r.Direction == direction))
            .OrderBy(r => r.Name).ThenBy(r => r.Id)
            .Select(r => new RouteSummary(r.Id, r.Name, r.UniversityId, r.Direction, r.IsActive))
            .ReadPage(page, pageSize, ct);
    }

    public async Task<RouteView> Details(int id, bool activeOnly, CancellationToken ct)
    {
        var routes = activeOnly ? db.AvailableRoutes() : db.Routes.AsQueryable();
        return await routes.AsNoTracking().Where(r => r.Id == id)
            .Select(r => new RouteView(r.Id, r.Name, r.UniversityId, r.Direction, r.IsActive,
                db.RouteStops.Where(s => s.RouteId == r.Id).OrderBy(s => s.StopOrder)
                    .Select(s => new RouteStopView(s.Id, s.StopId, s.Stop.Name, s.StopOrder,
                        s.ArrivalOffsetMinutes, s.Stop.UniversityId,
                        (r.Direction == Direction.Outbound || s.Stop.UniversityId == r.UniversityId) &&
                            db.RouteStops.Any(other => other.RouteId == r.Id && other.StopOrder > s.StopOrder &&
                                (r.Direction == Direction.Return || other.Stop.UniversityId == r.UniversityId)),
                        (r.Direction == Direction.Return || s.Stop.UniversityId == r.UniversityId) &&
                            db.RouteStops.Any(other => other.RouteId == r.Id && other.StopOrder < s.StopOrder &&
                                (r.Direction == Direction.Outbound || other.Stop.UniversityId == r.UniversityId))))
                    .ToList())).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("RouteNotFound", ErrorKind.Missing);
    }

    public async Task<RouteView> Save(int actor, int? id, RouteRequest request, CancellationToken ct)
    {
        var name = request.Name?.Trim();
        if (string.IsNullOrWhiteSpace(name) || name.Length > 200 || name.Any(char.IsControl))
            throw new RuleException("InvalidRouteName", ErrorKind.Invalid);
        var ordered = ValidateOrder(request.Direction, request.Stops);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var route = id.HasValue ? await db.LockRoute(id.Value, ct) :
            new Route { Name = name, UniversityId = request.UniversityId, Direction = request.Direction };
        // A reassigned trip can leave expired bookings referencing the old itinerary.
        if (id.HasValue && (await db.Trips.AnyAsync(t => t.RouteId == route.Id, ct) ||
            await db.RouteStops.AnyAsync(s => s.RouteId == route.Id && db.Bookings.Any(b =>
                b.BoardingRouteStopId == s.Id || b.AlightingRouteStopId == s.Id), ct)))
            throw new RuleException("RouteAlreadyScheduled");
        await ValidateCatalog(request.UniversityId, request.Direction, ordered, ct);
        route.Name = name;
        route.UniversityId = request.UniversityId;
        route.Direction = request.Direction;
        if (!id.HasValue)
            db.Routes.Add(route);
        else
        {
            // Separate delete/insert statements avoid transient unique-index collisions when reordering.
            await db.RouteStops.Where(s => s.RouteId == route.Id).ExecuteDeleteAsync(ct);
        }
        await db.SaveChangesAsync(ct);
        db.RouteStops.AddRange(ordered.Select(s => new RouteStop { RouteId = route.Id, StopId = s.StopId,
            StopOrder = s.StopOrder, ArrivalOffsetMinutes = s.ArrivalOffsetMinutes }));
        db.Audit(actor, id.HasValue ? "RouteUpdated" : "RouteCreated", route.Id, clock.GetUtcNow());
        await db.SaveChangesAsync(ct);
        var result = await Details(route.Id, false, ct);
        await tx.CommitAsync(ct);
        return result;
    }

    public async Task<RouteView> Activate(int actor, int id, bool active, CancellationToken ct)
    {
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var route = await db.LockRoute(id, ct);
        if (active)
            await ValidateExisting(route, ct);
        else
        {
            // Serialize sales against deactivation. No bus locks are acquired here.
            await db.Trips.FromSql($"SELECT * FROM \"Trips\" WHERE \"RouteId\" = {id} AND \"Status\" = 'Scheduled' ORDER BY \"Id\" FOR NO KEY UPDATE")
                .AsNoTracking().ToListAsync(ct);
        }
        if (route.IsActive != active)
        {
            route.IsActive = active;
            db.Audit(actor, active ? "RouteActivated" : "RouteDeactivated", id, clock.GetUtcNow());
            await db.SaveChangesAsync(ct);
        }
        var result = await Details(id, false, ct);
        await tx.CommitAsync(ct);
        return result;
    }

    internal async Task<int> ValidateExisting(Route route, CancellationToken ct)
    {
        var stops = await db.RouteStops.Where(s => s.RouteId == route.Id)
            .Select(s => new RouteStopRequest(s.StopId, s.StopOrder, s.ArrivalOffsetMinutes)).ToArrayAsync(ct);
        var ordered = ValidateOrder(route.Direction, stops);
        await ValidateCatalog(route.UniversityId, route.Direction, ordered, ct);
        return ordered[^1].ArrivalOffsetMinutes;
    }

    private static RouteStopRequest[] ValidateOrder(Direction direction, RouteStopRequest[]? stops)
    {
        if (!Enum.IsDefined(direction) || stops == null || stops.Length < 2 ||
            stops.Any(s => s == null || s.StopId <= 0 || s.StopOrder < 0 || s.ArrivalOffsetMinutes < 0) ||
            stops.Select(s => s.StopId).Distinct().Count() != stops.Length ||
            stops.Select(s => s.StopOrder).Distinct().Count() != stops.Length)
            throw new RuleException("InvalidRouteStops", ErrorKind.Invalid);
        var ordered = stops.OrderBy(s => s.StopOrder).ToArray();
        if (ordered.Zip(ordered.Skip(1)).Any(pair => pair.First.ArrivalOffsetMinutes > pair.Second.ArrivalOffsetMinutes))
            throw new RuleException("InvalidArrivalOffsets", ErrorKind.Invalid);
        return ordered;
    }

    private async Task ValidateCatalog(int universityId, Direction direction, RouteStopRequest[] ordered, CancellationToken ct)
    {
        var ids = ordered.Select(s => s.StopId).ToArray();
        var parents = await db.Stops.AsNoTracking().Where(s => ids.Contains(s.Id))
            .Select(s => new { s.Id, s.CityId, s.UniversityId }).ToListAsync(ct);
        if (parents.Count != ids.Length)
            throw new RuleException("InvalidStop", ErrorKind.Invalid);
        // Match CatalogService's city -> university -> stop lock order; recheck
        // the parent links after locking, since an unreferenced stop can be reassigned.
        var cityIds = parents.Select(p => p.CityId).Distinct().ToArray();
        var universityIds = parents.Where(p => p.UniversityId.HasValue).Select(p => p.UniversityId!.Value)
            .Append(universityId).Distinct().ToArray();
        var cities = await db.Cities.FromSql($"SELECT * FROM \"Cities\" WHERE \"Id\" = ANY({cityIds}) ORDER BY \"Id\" FOR SHARE")
            .AsNoTracking().ToListAsync(ct);
        var universities = await db.Universities.FromSql($"SELECT * FROM \"Universities\" WHERE \"Id\" = ANY({universityIds}) ORDER BY \"Id\" FOR SHARE")
            .AsNoTracking().ToListAsync(ct);
        var stops = await db.Stops.FromSql($"SELECT * FROM \"Stops\" WHERE \"Id\" = ANY({ids}) ORDER BY \"Id\" FOR SHARE")
            .AsNoTracking().ToListAsync(ct);
        var byId = stops.ToDictionary(s => s.Id);
        if (universities.Count != universityIds.Length || universities.Any(u => !u.IsActive))
            throw new RuleException("InvalidUniversity", ErrorKind.Invalid);
        if (cities.Count != cityIds.Length || cities.Any(c => !c.IsActive) || stops.Count != ids.Length ||
            stops.Any(s => !s.IsActive) || parents.Any(p => byId[p.Id].CityId != p.CityId || byId[p.Id].UniversityId != p.UniversityId))
            throw new RuleException("InvalidStop", ErrorKind.Invalid);
        var terminal = direction == Direction.Outbound ? ordered[^1] : ordered[0];
        if (byId[terminal.StopId].UniversityId != universityId)
            throw new RuleException("InvalidUniversityTerminal", ErrorKind.Invalid);
    }
}
