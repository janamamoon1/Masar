using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Route("api/v1")]
public sealed class TripDiscoveryController(CatalogService catalog, RouteService routes, TripSchedulingService trips) : ApiController
{
    [HttpGet("routes")]
    public async Task<Page<RouteSummary>> Routes(CancellationToken ct, int? universityId = null,
        Direction? direction = null, int page = 1, int pageSize = 20)
    {
        await catalog.EnsureStudent(UserId, ct);
        return await routes.List(true, universityId, direction, page, pageSize, ct);
    }

    [HttpGet("routes/{id:int}")]
    public async Task<RouteView> RouteDetails(int id, CancellationToken ct)
    {
        await catalog.EnsureStudent(UserId, ct);
        return await routes.Details(id, true, ct);
    }

    [HttpGet("trips")]
    public async Task<Page<TripView>> Trips(CancellationToken ct, int? universityId = null, int? routeId = null,
        Direction? direction = null, DateOnly? travelDate = null, int page = 1, int pageSize = 20)
    {
        await catalog.EnsureStudent(UserId, ct);
        return await trips.List(true, universityId, routeId, direction, travelDate, null, page, pageSize, ct);
    }

    [HttpGet("trips/{id:int}")]
    public async Task<TripView> Details(int id, CancellationToken ct)
    {
        await catalog.EnsureStudent(UserId, ct);
        return await trips.Details(id, ct);
    }

    [HttpGet("trips/{id:int}/stops")]
    public async Task<List<TripStopView>> Stops(int id, CancellationToken ct)
    {
        await catalog.EnsureStudent(UserId, ct);
        return await trips.Stops(id, ct);
    }
}
