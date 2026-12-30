using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/v1/admin/buses")]
public sealed class BusesController(FleetService fleet) : ApiController
{
    [HttpGet]
    public Task<List<Bus>> List(CancellationToken ct) => fleet.List(ct);

    [HttpGet("{id:int}")]
    public Task<Bus> Details(int id, CancellationToken ct) => fleet.Details(id, ct);

    [HttpPost]
    [ProducesResponseType<Bus>(StatusCodes.Status201Created)]
    public async Task<ActionResult<Bus>> Create(BusRequest request, CancellationToken ct)
    {
        var bus = await fleet.Save(UserId, null, request, ct);
        return CreatedAtAction(nameof(Details), new { id = bus.Id }, bus);
    }

    [HttpPut("{id:int}")]
    public Task<Bus> Update(int id, BusRequest request, CancellationToken ct) => fleet.Save(UserId, id, request, ct);

    [HttpGet("{id:int}/members")]
    public Task<List<int>> Members(int id, CancellationToken ct) => fleet.Members(id, ct);

    [HttpPost("{id:int}/members")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Add(int id, AddMember request, CancellationToken ct)
    {
        await fleet.ChangeMember(UserId, id, request.UserId, true, ct);
        return NoContent();
    }

    [HttpDelete("{id:int}/members/{userId:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Remove(int id, int userId, CancellationToken ct)
    {
        await fleet.ChangeMember(UserId, id, userId, false, ct);
        return NoContent();
    }
}
