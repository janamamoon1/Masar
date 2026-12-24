using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Authorize(Roles = MasarRoles.Admin)]
[Route("api/v1/admin")]
public sealed class AdministrationController(AdministrationService service) : ApiController
{
    [HttpGet("tickets")]
    public Task<Page<AdminTicketView>> Tickets(CancellationToken ct, int? studentId = null, int? tripId = null,
        TicketStatus? status = null, DateTimeOffset? from = null, DateTimeOffset? to = null, int page = 1, int pageSize = 20) =>
        service.Tickets(studentId, tripId, status, from, to, page, pageSize, ct);
    [HttpGet("tickets/{id:int}")]
    public Task<AdminTicketView> Ticket(int id, CancellationToken ct) => service.Ticket(id, ct);

    [HttpGet("payments")]
    public Task<Page<AdminPaymentView>> Payments(CancellationToken ct, int? studentId = null, int? tripId = null,
        PaymentStatus? status = null, DateTimeOffset? from = null,
        DateTimeOffset? to = null, int page = 1, int pageSize = 20) =>
        service.Payments(studentId, tripId, status, from, to, page, pageSize, ct);
    [HttpGet("payments/{id:int}")]
    public Task<AdminPaymentView> Payment(int id, CancellationToken ct) => service.Payment(id, ct);

    [Authorize(Roles = MasarRoles.BusOwner)]
    [HttpGet("ticket-scans")]
    public Task<Page<AdminScanView>> Scans(CancellationToken ct, int? ticketId = null, int? tripId = null,
        int? staffId = null, ScanResult? result = null, DateTimeOffset? from = null, DateTimeOffset? to = null,
        int page = 1, int pageSize = 20) =>
        service.Scans(UserId, ticketId, tripId, staffId, result, from, to, page, pageSize, ct);
    [Authorize(Roles = MasarRoles.BusOwner)]
    [HttpGet("ticket-scans/{id:int}")]
    public Task<AdminScanView> Scan(int id, CancellationToken ct) => service.Scan(UserId, id, ct);

    [HttpGet("refunds")]
    public Task<Page<AdminRefundView>> Refunds(CancellationToken ct, int? studentId = null,
        int? tripId = null, RefundStatus? status = null, int page = 1, int pageSize = 20) =>
        service.Refunds(studentId, tripId, status, page, pageSize, ct);

    [HttpGet("refunds/{id:int}")]
    public Task<AdminRefundView> Refund(int id, CancellationToken ct) => service.Refund(id, ct);

    [HttpPost("refunds/{id:int}/mock-refund")]
    public Task<AdminRefundView> MockRefund(int id, CancellationToken ct) => service.MockRefund(UserId, id, ct);

    [HttpGet("audit-logs")]
    public Task<Page<AdminAuditView>> Audits(CancellationToken ct, int? actorId = null, int? subjectUserId = null,
        int? resourceId = null, string? action = null, DateTimeOffset? from = null, DateTimeOffset? to = null,
        int page = 1, int pageSize = 20) =>
        service.Audits(actorId, subjectUserId, resourceId, action, from, to, page, pageSize, ct);
    [HttpGet("audit-logs/{id:int}")]
    public Task<AdminAuditView> Audit(int id, CancellationToken ct) => service.Audit(id, ct);

    [HttpGet("dashboard")]
    public Task<DashboardSummary> Dashboard(CancellationToken ct) => service.Dashboard(ct);
    [HttpGet("settings")]
    public Task<SystemSettingsView> Settings(CancellationToken ct) => service.Settings(ct);

    [HttpPut("settings")]
    public Task<SystemSettingsView> UpdateSettings(SystemSettingsView request, CancellationToken ct) =>
        service.UpdateSettings(UserId, request, ct);
}
