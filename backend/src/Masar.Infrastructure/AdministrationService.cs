using System.Data;
using System.Linq.Expressions;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed class AdministrationService(AppDbContext db, TimeProvider clock, FinancialSimulation simulation)
{
    private static readonly Expression<Func<Ticket, AdminTicketView>> TicketView = t =>
        new AdminTicketView(t.Id, t.StudentId, t.TripId, t.PaymentId, t.BoardingRouteStopId,
            t.AlightingRouteStopId, t.Fare, t.Status, t.IssuedAt, t.UsedAt, t.CancelledAt,
            t.Payment.Student.FullName, t.Payment.Status, t.Payment.Refund == null ? null : t.Payment.Refund.Amount,
            t.Payment.Refund == null ? null : t.Payment.Refund.Status);
    private static readonly Expression<Func<Payment, AdminPaymentView>> PaymentView = p =>
        new AdminPaymentView(p.Id, p.StudentId, p.TripId, p.Ticket == null ? null : p.Ticket.Id,
            p.BookingId, p.Amount, p.Status, p.CreatedAt, p.Refund == null ? p.RefundedAt : p.Refund.RefundedAt,
            p.FailureCode, p.Student.FullName, p.Ticket == null ? null : p.Ticket.Fare,
            p.Refund == null ? null : p.Refund.Amount, p.Refund == null ? null : p.Refund.Status);
    private static readonly Expression<Func<Refund, AdminRefundView>> RefundView = r =>
        new AdminRefundView(r.Id, r.PaymentId, r.Payment.TripId, r.Payment.StudentId, r.Payment.Student.FullName,
            r.Payment.Ticket!.Id, r.Payment.Ticket.Fare, r.Payment.Status, r.Amount, r.Status, r.CreatedAt,
            r.ProcessedById, r.RefundedAt);
    private static readonly Expression<Func<AuditLog, AdminAuditView>> AuditView = a =>
        new AdminAuditView(a.Id, a.ActorId, a.Action, a.ResourceId, a.SubjectUserId, a.CreatedAt);

    public Task<Page<AdminTicketView>> Tickets(int? studentId, int? tripId, TicketStatus? status,
        DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        ValidateEnum(status);
        (from, to) = Dates(from, to);
        return db.Tickets.AsNoTracking().Where(t => (!studentId.HasValue || t.StudentId == studentId) &&
            (!tripId.HasValue || t.TripId == tripId) && (!status.HasValue || t.Status == status) &&
            (!from.HasValue || t.IssuedAt >= from) && (!to.HasValue || t.IssuedAt < to))
            .OrderByDescending(t => t.IssuedAt).ThenByDescending(t => t.Id).Select(TicketView).ReadPage(page, pageSize, ct);
    }

    public Task<Page<AdminPaymentView>> Payments(int? studentId, int? tripId, PaymentStatus? status,
        DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        ValidateEnum(status);
        (from, to) = Dates(from, to);
        return db.Payments.AsNoTracking().Where(p => (!studentId.HasValue || p.StudentId == studentId) &&
            (!tripId.HasValue || p.TripId == tripId) && (!status.HasValue || p.Status == status) &&
            (!from.HasValue || p.CreatedAt >= from) &&
            (!to.HasValue || p.CreatedAt < to)).OrderByDescending(p => p.CreatedAt)
            .ThenByDescending(p => p.Id).Select(PaymentView).ReadPage(page, pageSize, ct);
    }

    private IQueryable<TicketScan> OwnerScans(int userId)
    {
        var trips = db.OperatorTrips(userId, ownerOnly: true);
        // Older wrong-trip attempts may contain a ticket ID belonging to a different owner.
        return db.TicketScans.AsNoTracking().Where(s => trips.Any(t => t.Id == s.TripId));
    }

    private static readonly Expression<Func<TicketScan, AdminScanView>> ScanView = s =>
        new AdminScanView(s.Id, s.Result == ScanResult.WrongTrip ? null : s.TicketId,
            s.TripId, s.StaffId, s.Result, s.ScannedAt);

    public async Task<Page<AdminScanView>> TripScans(int userId, int tripId, int page, int pageSize, CancellationToken ct)
    {
        await db.RequireOwner(userId, tripId, ct);
        return await Scans(userId, null, tripId, null, null, null, null, page, pageSize, ct);
    }

    public Task<Page<AdminScanView>> Scans(int userId, int? ticketId, int? tripId, int? staffId, ScanResult? result,
        DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        ValidateEnum(result);
        (from, to) = Dates(from, to);
        return OwnerScans(userId).Where(s => (!ticketId.HasValue || (s.Result != ScanResult.WrongTrip && s.TicketId == ticketId)) &&
            (!tripId.HasValue || s.TripId == tripId) && (!staffId.HasValue || s.StaffId == staffId) &&
            (!result.HasValue || s.Result == result) && (!from.HasValue || s.ScannedAt >= from) &&
            (!to.HasValue || s.ScannedAt < to)).OrderByDescending(s => s.ScannedAt)
            .ThenByDescending(s => s.Id).Select(ScanView).ReadPage(page, pageSize, ct);
    }

    public Task<Page<AdminRefundView>> Refunds(int? studentId, int? tripId, RefundStatus? status,
        int page, int pageSize, CancellationToken ct)
    {
        ValidateEnum(status);
        return db.Refunds.AsNoTracking().Where(r => (!studentId.HasValue || r.Payment.StudentId == studentId) &&
            (!tripId.HasValue || r.Payment.TripId == tripId) && (!status.HasValue || r.Status == status))
            .OrderByDescending(r => r.CreatedAt).ThenByDescending(r => r.Id).Select(RefundView).ReadPage(page, pageSize, ct);
    }

    public Task<AdminRefundView> Refund(int id, CancellationToken ct) =>
        Find(db.Refunds.AsNoTracking().Where(r => r.Id == id).Select(RefundView), "RefundNotFound", ct);

    public async Task<AdminRefundView> MockRefund(int actor, int id, CancellationToken ct)
    {
        simulation.RequireEnabled();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var refund = await db.Refunds.FromSql($"SELECT * FROM \"Refunds\" WHERE \"Id\" = {id} FOR NO KEY UPDATE")
            .Include(r => r.Payment).ThenInclude(p => p.Ticket).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("RefundNotFound", ErrorKind.Missing);
        if (refund.Status != RefundStatus.Pending)
            throw new RuleException("RefundAlreadyProcessed");
        if (refund.Payment.Status != PaymentStatus.Succeeded || refund.Amount != refund.Payment.Amount ||
            refund.Payment.Ticket?.Status != TicketStatus.Cancelled)
            throw new RuleException("PaymentNotRefundable");

        var now = clock.GetUtcNow();
        refund.Complete(actor, now);
        db.Audit(actor, "MockRefundCompleted", id, now);
        await db.SaveChangesAsync(ct);
        var view = await Refund(id, ct);
        await tx.CommitAsync(ct);
        return view;
    }

    public Task<Page<AdminAuditView>> Audits(int? actorId, int? subjectUserId, int? resourceId, string? action,
        DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        (from, to) = Dates(from, to);
        if (action?.Length > 128 || action?.Contains('\0') == true)
            throw new RuleException("InvalidAction", ErrorKind.Invalid);
        return db.AuditLogs.AsNoTracking().Where(a => (!actorId.HasValue || a.ActorId == actorId) &&
            (!subjectUserId.HasValue || a.SubjectUserId == subjectUserId) &&
            (!resourceId.HasValue || a.ResourceId == resourceId) &&
            (action == null || a.Action == action) && (!from.HasValue || a.CreatedAt >= from) &&
            (!to.HasValue || a.CreatedAt < to)).OrderByDescending(a => a.CreatedAt)
            .ThenByDescending(a => a.Id).Select(AuditView).ReadPage(page, pageSize, ct);
    }

    public Task<AdminTicketView> Ticket(int id, CancellationToken ct) =>
        Find(db.Tickets.AsNoTracking().Where(t => t.Id == id).Select(TicketView), "TicketNotFound", ct);
    public Task<AdminPaymentView> Payment(int id, CancellationToken ct) =>
        Find(db.Payments.AsNoTracking().Where(p => p.Id == id).Select(PaymentView), "PaymentNotFound", ct);
    public Task<AdminScanView> Scan(int userId, int id, CancellationToken ct) =>
        Find(OwnerScans(userId).Where(s => s.Id == id).Select(ScanView), "ScanNotFound", ct);
    public Task<AdminAuditView> Audit(int id, CancellationToken ct) =>
        Find(db.AuditLogs.AsNoTracking().Where(a => a.Id == id).Select(AuditView), "AuditLogNotFound", ct);

    public Task<SystemSettingsView> Settings(CancellationToken ct) =>
        Find(db.SystemSettings.AsNoTracking().Where(s => s.Id == 1)
            .Select(s => new SystemSettingsView(s.CancellationLeadMinutes, s.SalesLeadMinutes,
                s.HoldMinutes, s.QrOpeningMinutes, s.QrClosingMinutes)), "SettingsNotFound", ct);

    public async Task<SystemSettingsView> UpdateSettings(int actor, SystemSettingsView request, CancellationToken ct)
    {
        request.Validate();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var settings = await Find(db.SystemSettings.FromSqlRaw(
            """SELECT * FROM "SystemSettings" WHERE "Id" = 1 FOR UPDATE"""), "SettingsNotFound", ct);
        settings.CancellationLeadMinutes = request.CancellationLeadMinutes;
        settings.SalesLeadMinutes = request.SalesLeadMinutes;
        settings.HoldMinutes = request.HoldMinutes;
        settings.QrOpeningMinutes = request.QrOpeningMinutes;
        settings.QrClosingMinutes = request.QrClosingMinutes;
        db.Audit(actor, "SettingsUpdated", settings.Id, clock.GetUtcNow());
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return request;
    }

    public async Task<DashboardSummary> Dashboard(CancellationToken ct)
    {
        // A single consistent read snapshot; no operational or monetary writes.
        await using var tx = await db.Database.BeginTransactionAsync(IsolationLevel.RepeatableRead, ct);
        var userCount = await db.Users.CountAsync(ct);
        var activeUsers = await db.Users.CountAsync(u => EF.Property<bool>(u, "IsActive"), ct);
        var students = await db.Students.CountAsync(ct);
        var buses = await db.Buses.CountAsync(b => b.IsActive, ct);
        var trips = await db.Trips.GroupBy(t => t.Status)
            .Select(g => new StatusCount<TripStatus>(g.Key, g.Count())).ToListAsync(ct);
        var tickets = await db.Tickets.GroupBy(t => t.Status)
            .Select(g => new StatusCount<TicketStatus>(g.Key, g.Count())).ToListAsync(ct);
        var payments = await db.Payments.GroupBy(p => p.Status)
            .Select(g => new StatusCount<PaymentStatus>(g.Key, g.Count())).ToListAsync(ct);
        var scans = await db.TicketScans.GroupBy(s => s.Result)
            .Select(g => new StatusCount<ScanResult>(g.Key, g.Count())).ToListAsync(ct);
        var refunds = await db.Refunds.GroupBy(r => r.Status)
            .Select(g => new StatusCount<RefundStatus>(g.Key, g.Count())).ToListAsync(ct);
        var audits = await db.AuditLogs.CountAsync(ct);
        await tx.CommitAsync(ct);
        return new(userCount, activeUsers, students, buses, Complete(trips), Complete(tickets),
            Complete(payments), Complete(scans), Complete(refunds), audits);
    }

    private static List<StatusCount<T>> Complete<T>(List<StatusCount<T>> counts) where T : struct, Enum =>
        Enum.GetValues<T>().Select(status => new StatusCount<T>(status,
            counts.Where(c => EqualityComparer<T>.Default.Equals(c.Status, status)).Sum(c => c.Count))).ToList();

    private static async Task<T> Find<T>(IQueryable<T> query, string error, CancellationToken ct) where T : class =>
        await query.SingleOrDefaultAsync(ct) ?? throw new RuleException(error, ErrorKind.Missing);

    private static void ValidateEnum<T>(T? value) where T : struct, Enum
    {
        if (value.HasValue && !Enum.IsDefined(value.Value))
            throw new RuleException("InvalidFilter", ErrorKind.Invalid);
    }

    private static (DateTimeOffset?, DateTimeOffset?) Dates(DateTimeOffset? from, DateTimeOffset? to)
    {
        if (from.HasValue && to.HasValue && from >= to)
            throw new RuleException("InvalidDateRange", ErrorKind.Invalid);
        return (from?.ToUniversalTime(), to?.ToUniversalTime());
    }
}
