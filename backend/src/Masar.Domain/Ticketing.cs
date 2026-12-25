namespace Masar.Domain;

public enum TicketStatus { Issued, Used, Cancelled }
public enum PaymentMethod { Mock, InternalWallet }
public enum PaymentStatus { Succeeded, Failed, Refunded }
public enum TransactionKind { Purchase, Refund }
public enum ScanResult { Valid, AlreadyUsed, Invalid, WrongTrip, Cancelled }

public sealed class Payment : Entity
{
    public required int StudentId { get; init; }
    public required int TripId { get; init; }
    public required int BoardingRouteStopId { get; init; }
    public required int AlightingRouteStopId { get; init; }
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

    public WalletTransaction? TryPurchase(Payment payment)
    {
        if (payment.Method != PaymentMethod.InternalWallet || payment.StudentId != StudentId || payment.Amount <= 0)
            throw new InvalidOperationException("Invalid wallet purchase.");
        if (Balance < payment.Amount)
            return null;

        Balance -= payment.Amount;
        return Entry(payment, TransactionKind.Purchase, payment.CreatedAt);
    }

    public WalletTransaction Refund(Payment payment, DateTimeOffset now)
    {
        if (payment.StudentId != StudentId || payment.Status != PaymentStatus.Succeeded || payment.Amount <= 0)
            throw new InvalidOperationException("Only a successful payment by this student can be refunded.");

        payment.Status = PaymentStatus.Refunded;
        payment.RefundedAt = now;
        Balance += payment.Amount;
        return Entry(payment, TransactionKind.Refund, now);
    }

    private WalletTransaction Entry(Payment payment, TransactionKind kind, DateTimeOffset now) =>
        new()
        {
            StudentId = StudentId, Payment = payment, Amount = payment.Amount, Kind = kind,
            CreatedAt = now, BalanceAfter = Balance
        };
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
