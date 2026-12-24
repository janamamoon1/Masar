using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/v1/admin/universities")]
public sealed class UniversitiesController(CatalogService catalog) : ApiController
{
    [HttpGet]
    public Task<List<UniversityView>> List(CancellationToken ct) => catalog.Universities(false, ct);

    [HttpGet("{id:int}")]
    public Task<UniversityView> Details(int id, CancellationToken ct) => catalog.UniversityDetails(id, ct);

    [HttpPost]
    [ProducesResponseType<UniversityView>(StatusCodes.Status201Created)]
    public async Task<ActionResult<UniversityView>> Create(CatalogNameRequest request, CancellationToken ct)
    {
        var item = await catalog.SaveUniversity(null, request, ct);
        return CreatedAtAction(nameof(Details), new { id = item.Id }, item);
    }

    [HttpPut("{id:int}")]
    public Task<UniversityView> Update(int id, CatalogNameRequest request, CancellationToken ct) =>
        catalog.SaveUniversity(id, request, ct);

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Deactivate(int id, CancellationToken ct)
    {
        await catalog.DeactivateUniversity(id, ct);
        return NoContent();
    }
}
