using Masar.Domain;

namespace Masar.Application;

public sealed record PurchaseRequest(Guid TripId, Guid BoardingRouteStopId, Guid AlightingRouteStopId,
    PaymentMethod PaymentMethod, string IdempotencyKey)
{
    public void Validate()
    {
        if (string.IsNullOrWhiteSpace(IdempotencyKey) || IdempotencyKey.Length > 128 ||
            IdempotencyKey.Contains('\0') || !Enum.IsDefined(PaymentMethod))
            throw new RuleException("InvalidPurchase", ErrorKind.Invalid);
    }

    public void EnsureSameRequest(Payment prior)
    {
        if (prior.TripId != TripId || prior.BoardingRouteStopId != BoardingRouteStopId ||
            prior.AlightingRouteStopId != AlightingRouteStopId || prior.Method != PaymentMethod)
            throw new RuleException("IdempotencyKeyReused");
    }
}

public sealed record TicketView(Guid Id, Guid TripId, Guid BoardingRouteStopId, Guid AlightingRouteStopId,
    Guid PaymentId, decimal Fare, TicketStatus Status, DateTimeOffset IssuedAt,
    DateTimeOffset? UsedAt, DateTimeOffset? CancelledAt, string? QrToken)
{
    public override string ToString() => $"Ticket {Id} ({Status})";
}

public sealed record PaymentView(Guid Id, Guid TripId, Guid? TicketId, PaymentMethod Method, decimal Amount,
    PaymentStatus Status, DateTimeOffset CreatedAt, DateTimeOffset? RefundedAt, string? FailureCode);

public sealed record CancelTripRequest(string Reason);

public interface IPaymentProvider
{
    Task<bool> Charge(Guid paymentId, decimal amount, CancellationToken ct);
}

public interface ITicketTokens
{
    (string Hash, string Protected) Create();
    string Reveal(string protectedToken);
    string Hash(string token);
}

public sealed record StopChoice(Guid Id, int Order, int OffsetMinutes, Guid? UniversityId);

public static class TicketPolicy
{
    public static void CheckCancellation(DateTimeOffset issued, DateTimeOffset departure,
        DateTimeOffset now, SystemSettings settings)
    {
        if (now > issued.AddMinutes(settings.CancellationWindowMinutes) ||
            now >= departure)
            throw new RuleException("CancellationClosed");
    }

    public static void ValidateStops(IReadOnlyCollection<StopChoice> routeStops, PurchaseRequest request,
        Direction direction, Guid universityId)
    {
        var boarding = routeStops.SingleOrDefault(s => s.Id == request.BoardingRouteStopId);
        var alighting = routeStops.SingleOrDefault(s => s.Id == request.AlightingRouteStopId);
        if (boarding == null || alighting == null || boarding.Order >= alighting.Order ||
            boarding.OffsetMinutes > alighting.OffsetMinutes)
            throw new RuleException("InvalidStopSequence", ErrorKind.Invalid);

        var campus = direction == Direction.Outbound ? alighting : boarding;
        if (campus.UniversityId != universityId)
            throw new RuleException("InvalidUniversityStop", ErrorKind.Invalid);
    }
}
