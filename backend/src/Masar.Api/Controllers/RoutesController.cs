using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/v1/admin/routes")]
public sealed class RoutesController(RouteService routes) : ApiController
{
    [HttpGet]
    public Task<Page<RouteSummary>> List(CancellationToken ct, int? universityId = null, Direction? direction = null,
        int page = 1, int pageSize = 20) => routes.List(false, universityId, direction, page, pageSize, ct);

    [HttpGet("{id:int}")]
    public Task<RouteView> Details(int id, CancellationToken ct) => routes.Details(id, false, ct);

    [HttpPost]
    [ProducesResponseType<RouteView>(StatusCodes.Status201Created)]
    public async Task<ActionResult<RouteView>> Create(RouteRequest request, CancellationToken ct)
    {
        var route = await routes.Save(UserId, null, request, ct);
        return CreatedAtAction(nameof(Details), new { id = route.Id }, route);
    }

    [HttpPut("{id:int}")]
    public Task<RouteView> Update(int id, RouteRequest request, CancellationToken ct) => routes.Save(UserId, id, request, ct);

    [HttpPut("{id:int}/activation")]
    public Task<RouteView> Activate(int id, RouteActivationRequest request, CancellationToken ct) =>
        routes.Activate(UserId, id, request.IsActive, ct);
}
