using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = "Admin")]
[Route("api/v1/admin/trips")]
public sealed class TripsController(FleetService fleet, TicketService ticketing, TripSchedulingService trips) : ApiController
{
    [HttpGet]
    public Task<Page<TripView>> List(CancellationToken ct, int? universityId = null, int? routeId = null,
        Direction? direction = null, DateOnly? travelDate = null, TripStatus? status = null,
        int page = 1, int pageSize = 20) => trips.List(false, universityId, routeId, direction, travelDate, status, page, pageSize, ct);

    [HttpGet("{id:int}")]
    public Task<TripView> Details(int id, CancellationToken ct) => trips.Details(id, ct);

    [HttpGet("{id:int}/stops")]
    public Task<List<TripStopView>> Stops(int id, CancellationToken ct) => trips.Stops(id, ct);

    [HttpPost]
    [ProducesResponseType<TripView>(StatusCodes.Status201Created)]
    public async Task<ActionResult<TripView>> Create(ScheduleTripRequest request, CancellationToken ct)
    {
        var trip = await trips.Save(UserId, null, request, ct);
        return CreatedAtAction(nameof(Details), new { id = trip.Id }, trip);
    }

    [HttpPut("{id:int}")]
    public Task<TripView> Update(int id, ScheduleTripRequest request, CancellationToken ct) => trips.Save(UserId, id, request, ct);

    [HttpPost("{id:int}/start")]
    public Task<TripView> Start(int id, CancellationToken ct) => trips.Transition(UserId, id, TripStatus.InProgress, ct);

    [HttpPost("{id:int}/complete")]
    public Task<TripView> Complete(int id, CancellationToken ct) => trips.Transition(UserId, id, TripStatus.Completed, ct);

    [HttpGet("{id:int}/staff")]
    public Task<List<int>> Staff(int id, CancellationToken ct) => fleet.Staff(id, ct);

    [HttpPut("{id:int}/staff")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Replace(int id, StaffRequest request, CancellationToken ct)
    {
        await fleet.ReplaceStaff(UserId, id, request, ct);
        return NoContent();
    }

    [HttpPost("{id:int}/cancel")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Cancel(int id, CancelTripRequest request, CancellationToken ct)
    {
        await ticketing.CancelTrip(UserId, id, request, ct);
        return NoContent();
    }
}
