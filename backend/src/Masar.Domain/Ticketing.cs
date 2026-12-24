namespace Masar.Domain;

public enum TicketStatus { Issued, Used, Cancelled }
public enum PaymentMethod { Mock, InternalWallet }
public enum PaymentStatus { Succeeded, Failed, Refunded }
public enum TransactionKind { Purchase, Refund }
public enum ScanResult { Valid, AlreadyUsed, Invalid, WrongTrip, Cancelled, Expired, UnauthorizedOperator }

public enum RefundStatus { Pending, Refunded }

public sealed class Booking : Entity
{
    public required int StudentId { get; init; }
    public required int TripId { get; init; }
    public required int BoardingRouteStopId { get; init; }
    public required int AlightingRouteStopId { get; init; }
    public required decimal Fare { get; init; }
    public required DateTimeOffset CreatedAt { get; init; }
    public required DateTimeOffset ExpiresAt { get; init; }
    public int SalesLeadMinutes { get; init; } = SystemSettings.DefaultSalesLead;
    public DateTimeOffset? PaidAt { get; set; }
    public DateTimeOffset? ReleasedAt { get; set; }
}

public sealed class Refund : Entity
{
    public required int PaymentId { get; init; }
    public Payment Payment { get; private set; } = null!;
    public required decimal Amount { get; init; }
    public required DateTimeOffset CreatedAt { get; init; }
    public RefundStatus Status { get; private set; } = RefundStatus.Pending;
    public int? ProcessedById { get; private set; }
    public DateTimeOffset? RefundedAt { get; private set; }

    public void Complete(int actor, DateTimeOffset now)
    {
        if (Status != RefundStatus.Pending)
            throw new InvalidOperationException("Refund already completed.");
        Status = RefundStatus.Refunded;
        ProcessedById = actor;
        RefundedAt = now;
    }
}

public sealed class Payment : Entity
{
    public required int StudentId { get; init; }
    public required int TripId { get; init; }
    public required int BoardingRouteStopId { get; init; }
    public required int AlightingRouteStopId { get; init; }
    public int? BookingId { get; init; }
    public Refund? Refund { get; private set; }
    public Student Student { get; private set; } = null!;
    public required string IdempotencyKey { get; init; }
    public required PaymentMethod Method { get; init; }
    public required decimal Amount { get; init; }
    public required DateTimeOffset CreatedAt { get; init; }
    public PaymentStatus Status { get; set; }
    public string? FailureCode { get; set; }
    public DateTimeOffset? RefundedAt { get; set; }
    public Ticket? Ticket { get; private set; }
}

public sealed class Ticket : Entity
{
    public required int StudentId { get; init; }
    public required int TripId { get; init; }
    public required int BoardingRouteStopId { get; init; }
    public required int AlightingRouteStopId { get; init; }
    public int PaymentId { get; private set; }
    public required Payment Payment { get; init; }
    public required decimal Fare { get; init; }
    public required DateTimeOffset IssuedAt { get; init; }
    // Capture durations, never a mutable "expired" status or a client-provided deadline.
    public int CancellationLeadMinutes { get; init; } = SystemSettings.DefaultCancellationLead;
    public int QrOpeningMinutes { get; init; } = SystemSettings.DefaultQrOpening;
    public int QrClosingMinutes { get; init; } = SystemSettings.DefaultQrClosing;
    public required string TokenHash { get; init; }
    public required string ProtectedToken { get; init; }
    public TicketStatus Status { get; private set; }
    public DateTimeOffset? UsedAt { get; private set; }
    public DateTimeOffset? CancelledAt { get; private set; }

    public ScanResult Scan(Trip trip, DateTimeOffset now)
    {
        if (TripId != trip.Id)
            return ScanResult.WrongTrip;
        if (Status == TicketStatus.Cancelled || trip.Status == TripStatus.Cancelled)
            return ScanResult.Cancelled;
        if (Status == TicketStatus.Used)
            return ScanResult.AlreadyUsed;
        if (trip.Status is not (TripStatus.Scheduled or TripStatus.InProgress) || Status != TicketStatus.Issued)
            return ScanResult.Invalid;
        if (Payment.Status != PaymentStatus.Succeeded || Payment.StudentId != StudentId ||
            Payment.TripId != TripId || Payment.Amount != Fare)
            return ScanResult.Invalid;

        var elapsed = now - trip.DepartureAt;
        if (elapsed < TimeSpan.FromMinutes(-QrOpeningMinutes))
            return ScanResult.Invalid;
        if (elapsed >= TimeSpan.FromMinutes(QrClosingMinutes))
            return ScanResult.Expired;

        Status = TicketStatus.Used;
        UsedAt = now;
        return ScanResult.Valid;
    }

    public void Cancel(DateTimeOffset now)
    {
        if (Status != TicketStatus.Issued)
            throw new InvalidOperationException("Only issued tickets can be cancelled.");
        Status = TicketStatus.Cancelled;
        CancelledAt = now;
    }
}

public sealed class Wallet
{
    public required int StudentId { get; init; }
    public decimal Balance { get; private set; }
}

public sealed class WalletTransaction : Entity
{
    public required int StudentId { get; init; }
    public int PaymentId { get; init; }
    internal Payment Payment { get; init; } = null!;
    public required TransactionKind Kind { get; init; }
    public required decimal Amount { get; init; }
    public required decimal BalanceAfter { get; init; }
    public required DateTimeOffset CreatedAt { get; init; }
}

public sealed class TicketScan : Entity
{
    public int? TicketId { get; init; }
    public required int TripId { get; init; }
    public required int StaffId { get; init; }
    public required ScanResult Result { get; init; }
    public required DateTimeOffset ScannedAt { get; init; }
}

public sealed class SystemSettings
{
    public int Id { get; init; } = 1;
    public const int DefaultSalesLead = 30;
    public const int DefaultCancellationLead = 120;
    public const int DefaultQrOpening = 60;
    public const int DefaultQrClosing = 30;
    public int HoldMinutes { get; set; } = 10;
    public int SalesLeadMinutes { get; set; } = DefaultSalesLead;
    public int CancellationLeadMinutes { get; set; } = DefaultCancellationLead;
    public int QrOpeningMinutes { get; set; } = DefaultQrOpening;
    public int QrClosingMinutes { get; set; } = DefaultQrClosing;
    // Legacy purchase-relative setting, retained for existing deployments.
    public int CancellationWindowMinutes { get; set; } = 30;
}

public sealed class AuditLog : Entity
{
    public required int ActorId { get; init; }
    public required string Action { get; init; }
    public required int ResourceId { get; init; }
    public int? SubjectUserId { get; init; }
    public required DateTimeOffset CreatedAt { get; init; }
}
