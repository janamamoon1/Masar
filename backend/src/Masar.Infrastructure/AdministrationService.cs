using System.Data;
using System.Linq.Expressions;
using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed class AdministrationService(AppDbContext db)
{
    private static readonly Expression<Func<Ticket, AdminTicketView>> TicketView = t =>
        new AdminTicketView(t.Id, t.StudentId, t.TripId, t.PaymentId, t.BoardingRouteStopId,
            t.AlightingRouteStopId, t.Fare, t.Status, t.IssuedAt, t.UsedAt, t.CancelledAt);
    private static readonly Expression<Func<Payment, AdminPaymentView>> PaymentView = p =>
        new AdminPaymentView(p.Id, p.StudentId, p.TripId, p.Ticket == null ? null : p.Ticket.Id,
            p.Method, p.Amount, p.Status, p.CreatedAt, p.RefundedAt, p.FailureCode);
    private static readonly Expression<Func<TicketScan, AdminScanView>> ScanView = s =>
        new AdminScanView(s.Id, s.TicketId, s.TripId, s.StaffId, s.Result, s.ScannedAt);
    private static readonly Expression<Func<WalletTransaction, AdminWalletTransactionView>> TransactionView = w =>
        new AdminWalletTransactionView(w.Id, w.StudentId, w.PaymentId, w.Kind, w.Amount, w.BalanceAfter, w.CreatedAt);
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
        PaymentMethod? method, DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        ValidateEnum(status);
        ValidateEnum(method);
        (from, to) = Dates(from, to);
        return db.Payments.AsNoTracking().Where(p => (!studentId.HasValue || p.StudentId == studentId) &&
            (!tripId.HasValue || p.TripId == tripId) && (!status.HasValue || p.Status == status) &&
            (!method.HasValue || p.Method == method) && (!from.HasValue || p.CreatedAt >= from) &&
            (!to.HasValue || p.CreatedAt < to)).OrderByDescending(p => p.CreatedAt)
            .ThenByDescending(p => p.Id).Select(PaymentView).ReadPage(page, pageSize, ct);
    }

    public Task<Page<AdminScanView>> Scans(int? ticketId, int? tripId, int? staffId, ScanResult? result,
        DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        ValidateEnum(result);
        (from, to) = Dates(from, to);
        return db.TicketScans.AsNoTracking().Where(s => (!ticketId.HasValue || s.TicketId == ticketId) &&
            (!tripId.HasValue || s.TripId == tripId) && (!staffId.HasValue || s.StaffId == staffId) &&
            (!result.HasValue || s.Result == result) && (!from.HasValue || s.ScannedAt >= from) &&
            (!to.HasValue || s.ScannedAt < to)).OrderByDescending(s => s.ScannedAt)
            .ThenByDescending(s => s.Id).Select(ScanView).ReadPage(page, pageSize, ct);
    }

    public Task<Page<AdminWalletTransactionView>> Transactions(int? studentId, int? paymentId, TransactionKind? kind,
        DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        ValidateEnum(kind);
        (from, to) = Dates(from, to);
        return db.WalletTransactions.AsNoTracking().Where(w => (!studentId.HasValue || w.StudentId == studentId) &&
            (!paymentId.HasValue || w.PaymentId == paymentId) && (!kind.HasValue || w.Kind == kind) &&
            (!from.HasValue || w.CreatedAt >= from) && (!to.HasValue || w.CreatedAt < to))
            .OrderByDescending(w => w.CreatedAt).ThenByDescending(w => w.Id).Select(TransactionView).ReadPage(page, pageSize, ct);
    }

    public Task<Page<AdminAuditView>> Audits(int? actorId, int? subjectUserId, int? resourceId, string? action,
        DateTimeOffset? from, DateTimeOffset? to, int page, int pageSize, CancellationToken ct)
    {
        (from, to) = Dates(from, to);
        if (action?.Length > 128)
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
    public Task<AdminScanView> Scan(int id, CancellationToken ct) =>
        Find(db.TicketScans.AsNoTracking().Where(s => s.Id == id).Select(ScanView), "ScanNotFound", ct);
    public Task<AdminWalletTransactionView> Transaction(int id, CancellationToken ct) =>
        Find(db.WalletTransactions.AsNoTracking().Where(w => w.Id == id).Select(TransactionView), "WalletTransactionNotFound", ct);
    public Task<AdminAuditView> Audit(int id, CancellationToken ct) =>
        Find(db.AuditLogs.AsNoTracking().Where(a => a.Id == id).Select(AuditView), "AuditLogNotFound", ct);

    public Task<SystemSettingsView> Settings(CancellationToken ct) =>
        Find(db.SystemSettings.AsNoTracking().Where(s => s.Id == 1)
            .Select(s => new SystemSettingsView(s.CancellationWindowMinutes)), "SettingsNotFound", ct);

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
        var transactions = await db.WalletTransactions.CountAsync(ct);
        var audits = await db.AuditLogs.CountAsync(ct);
        await tx.CommitAsync(ct);
        return new(userCount, activeUsers, students, buses, Complete(trips), Complete(tickets),
            Complete(payments), Complete(scans), transactions, audits);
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
