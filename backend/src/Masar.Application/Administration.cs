using Masar.Domain;

namespace Masar.Application;

public sealed record AdminTicketView(int Id, int StudentId, int TripId, int PaymentId,
    int BoardingRouteStopId, int AlightingRouteStopId, decimal Fare, TicketStatus Status,
    DateTimeOffset IssuedAt, DateTimeOffset? UsedAt, DateTimeOffset? CancelledAt);

public sealed record AdminPaymentView(int Id, int StudentId, int TripId, int? TicketId,
    PaymentMethod Method, decimal Amount, PaymentStatus Status, DateTimeOffset CreatedAt,
    DateTimeOffset? RefundedAt, string? FailureCode);

public sealed record AdminScanView(int Id, int? TicketId, int TripId, int StaffId,
    ScanResult Result, DateTimeOffset ScannedAt);

public sealed record AdminWalletTransactionView(int Id, int StudentId, int PaymentId,
    TransactionKind Kind, decimal Amount, decimal BalanceAfter, DateTimeOffset CreatedAt);

public sealed record AdminAuditView(int Id, int ActorId, string Action, int ResourceId,
    int? SubjectUserId, DateTimeOffset CreatedAt);

public sealed record SystemSettingsView(int CancellationWindowMinutes);

public sealed record StatusCount<T>(T Status, int Count);

public sealed record DashboardSummary(int Users, int ActiveUsers, int Students, int ActiveBuses,
    List<StatusCount<TripStatus>> Trips, List<StatusCount<TicketStatus>> Tickets,
    List<StatusCount<PaymentStatus>> Payments, List<StatusCount<ScanResult>> Scans,
    int WalletTransactions, int AuditLogs);
