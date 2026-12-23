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
        PaymentStatus? status = null, PaymentMethod? method = null, DateTimeOffset? from = null,
        DateTimeOffset? to = null, int page = 1, int pageSize = 20) =>
        service.Payments(studentId, tripId, status, method, from, to, page, pageSize, ct);
    [HttpGet("payments/{id:int}")]
    public Task<AdminPaymentView> Payment(int id, CancellationToken ct) => service.Payment(id, ct);

    [HttpGet("ticket-scans")]
    public Task<Page<AdminScanView>> Scans(CancellationToken ct, int? ticketId = null, int? tripId = null,
        int? staffId = null, ScanResult? result = null, DateTimeOffset? from = null, DateTimeOffset? to = null,
        int page = 1, int pageSize = 20) =>
        service.Scans(ticketId, tripId, staffId, result, from, to, page, pageSize, ct);
    [HttpGet("ticket-scans/{id:int}")]
    public Task<AdminScanView> Scan(int id, CancellationToken ct) => service.Scan(id, ct);

    [HttpGet("wallet-transactions")]
    public Task<Page<AdminWalletTransactionView>> Transactions(CancellationToken ct, int? studentId = null,
        int? paymentId = null, TransactionKind? kind = null, DateTimeOffset? from = null,
        DateTimeOffset? to = null, int page = 1, int pageSize = 20) =>
        service.Transactions(studentId, paymentId, kind, from, to, page, pageSize, ct);
    [HttpGet("wallet-transactions/{id:int}")]
    public Task<AdminWalletTransactionView> Transaction(int id, CancellationToken ct) => service.Transaction(id, ct);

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
}
