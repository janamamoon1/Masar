using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/v1/admin/stops")]
public sealed class StopsController(CatalogService catalog) : ApiController
{
    [HttpGet]
    public Task<List<StopView>> List(CancellationToken ct) => catalog.Stops(false, ct);

    [HttpGet("{id:int}")]
    public Task<StopView> Details(int id, CancellationToken ct) => catalog.StopDetails(id, ct);

    [HttpPost]
    [ProducesResponseType<StopView>(StatusCodes.Status201Created)]
    public async Task<ActionResult<StopView>> Create(StopRequest request, CancellationToken ct)
    {
        var item = await catalog.SaveStop(null, request, ct);
        return CreatedAtAction(nameof(Details), new { id = item.Id }, item);
    }

    [HttpPut("{id:int}")]
    public Task<StopView> Update(int id, StopRequest request, CancellationToken ct) =>
        catalog.SaveStop(id, request, ct);

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Deactivate(int id, CancellationToken ct)
    {
        await catalog.DeactivateStop(id, ct);
        return NoContent();
    }
}
