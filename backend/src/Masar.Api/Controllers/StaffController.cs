using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Masar.Api.Controllers;

[Route("api/v1/staff/trips")]
public sealed class StaffController(FleetService fleet, TripOperations operations, AdministrationService history) : ApiController
{
    [HttpGet]
    public Task<List<Assignment>> Assignments(CancellationToken ct) => fleet.Assignments(UserId, ct);

    [Authorize(Roles = MasarRoles.BusOwner)]
    [HttpGet("{id:int}/manifest")]
    public Task<List<ManifestStop>> Manifest(int id, CancellationToken ct) => operations.Manifest(UserId, id, ct);

    [Authorize(Roles = MasarRoles.BusOwner)]
    [HttpGet("{id:int}/passengers")]
    public Task<Page<ManifestPassenger>> Passengers(int id, CancellationToken ct, int page = 1, int pageSize = 20) =>
        operations.Passengers(UserId, id, page, pageSize, ct);

    [Authorize(Roles = MasarRoles.BusOwner)]
    [HttpGet("{id:int}/scans")]
    public Task<Page<AdminScanView>> Scans(int id, CancellationToken ct, int page = 1, int pageSize = 20) =>
        history.TripScans(UserId, id, page, pageSize, ct);

    [EnableRateLimiting("scan")]
    [EndpointSummary("Check and consume a paid ticket during the configured QR window")]
    [ProducesResponseType<ScanView>(StatusCodes.Status200OK)]
    [ProducesResponseType<ScanView>(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    [HttpPost("{id:int}/scan")]
    public async Task<ActionResult<ScanView>> Scan(int id, ScanRequest request, CancellationToken ct)
    {
        var response = await operations.Scan(UserId, id, request, ct);
        return response.Result == ScanResult.UnauthorizedOperator
            ? StatusCode(StatusCodes.Status403Forbidden, response) : Ok(response);
    }
}
