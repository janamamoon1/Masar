using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/v1/admin/trips/{id:guid}")]
public sealed class TripsController(FleetService fleet, TicketService ticketing) : ApiController
{
    [HttpGet("staff")]
    public Task<List<Guid>> Staff(Guid id, CancellationToken ct) => fleet.Staff(id, ct);

    [HttpPut("staff")]
    public async Task<IActionResult> Replace(Guid id, StaffRequest request, CancellationToken ct)
    {
        await fleet.ReplaceStaff(UserId, id, request, ct);
        return NoContent();
    }

    [HttpPost("cancel")]
    public async Task<IActionResult> Cancel(Guid id, CancelTripRequest request, CancellationToken ct)
    {
        await ticketing.CancelTrip(UserId, id, request, ct);
        return NoContent();
    }
}
