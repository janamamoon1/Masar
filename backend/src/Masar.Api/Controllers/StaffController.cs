using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Route("api/v1/staff/trips")]
public sealed class StaffController(FleetService fleet, TripOperations operations) : ApiController
{
    [HttpGet]
    public Task<List<Assignment>> Assignments(CancellationToken ct) => fleet.Assignments(UserId, ct);

    [HttpGet("{id:guid}/manifest")]
    public Task<List<ManifestStop>> Manifest(Guid id, CancellationToken ct) => operations.Manifest(UserId, id, ct);

    [EndpointSummary("Check and consume a paid ticket for the assigned trip")]
    [EndpointDescription("Checks the token, payment and operational status online without a time limit. Returns the post-scan status and journey details for matching tickets only. Unknown and wrong-trip tokens return a null ticket.")]
    [HttpPost("{id:guid}/scan")]
    public Task<ScanView> Scan(Guid id, ScanRequest request, CancellationToken ct) =>
        operations.Scan(UserId, id, request, ct);
}
