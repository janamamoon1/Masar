using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/v1/admin/cities")]
public sealed class CitiesController(CatalogService catalog) : ApiController
{
    [HttpGet]
    public Task<List<CityView>> List(CancellationToken ct) => catalog.Cities(false, ct);

    [HttpGet("{id:int}")]
    public Task<CityView> Details(int id, CancellationToken ct) => catalog.CityDetails(id, ct);

    [HttpPost]
    [ProducesResponseType<CityView>(StatusCodes.Status201Created)]
    public async Task<ActionResult<CityView>> Create(CatalogNameRequest request, CancellationToken ct)
    {
        var item = await catalog.SaveCity(null, request, ct);
        return CreatedAtAction(nameof(Details), new { id = item.Id }, item);
    }

    [HttpPut("{id:int}")]
    public Task<CityView> Update(int id, CatalogNameRequest request, CancellationToken ct) =>
        catalog.SaveCity(id, request, ct);

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Deactivate(int id, CancellationToken ct)
    {
        await catalog.DeactivateCity(id, ct);
        return NoContent();
    }
}
