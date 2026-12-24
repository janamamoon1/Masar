using System.Text.Json.Serialization;
using Masar.Domain;

namespace Masar.Application;

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record BookingRequest(int TripId, int BoardingRouteStopId, int AlightingRouteStopId);

public sealed record BookingView(int Id, int TripId, int BoardingRouteStopId, int AlightingRouteStopId,
    decimal Fare, DateTimeOffset CreatedAt, DateTimeOffset ExpiresAt);

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record PaymentRequest(string IdempotencyKey)
{
    public override string ToString() => nameof(PaymentRequest);

    public void Validate()
    {
        if (string.IsNullOrWhiteSpace(IdempotencyKey) || IdempotencyKey.Length > 128 || IdempotencyKey.Contains('\0'))
            throw new RuleException("InvalidPayment", ErrorKind.Invalid);
    }
}

public sealed record TicketView(int Id, int TripId, int BoardingRouteStopId, int AlightingRouteStopId,
    int PaymentId, decimal Fare, TicketStatus Status, DateTimeOffset IssuedAt,
    DateTimeOffset? UsedAt, DateTimeOffset? CancelledAt, string? QrToken)
{
    public override string ToString() => $"Ticket {Id} ({Status})";
}

public sealed record PaymentView(int Id, int TripId, int? TicketId, int? BookingId, decimal Amount,
    PaymentStatus Status, DateTimeOffset CreatedAt, DateTimeOffset? RefundedAt, string? FailureCode,
    RefundStatus? RefundStatus, decimal? RefundAmount);

public sealed record CancelTripRequest(string Reason);

public interface IPaymentProvider
{
    Task<bool> Charge(decimal amount, CancellationToken ct);
}

public interface ITicketTokens
{
    (string Hash, string Protected) Create();
    string Reveal(string protectedToken);
    string Hash(string token);
}

public sealed record StopChoice(int Id, int Order, int OffsetMinutes, int? UniversityId);

public static class TicketPolicy
{
    public static void CheckCancellation(DateTimeOffset departure, DateTimeOffset now,
        int leadMinutes = SystemSettings.DefaultCancellationLead)
    {
        if (departure - now < TimeSpan.FromMinutes(leadMinutes))
            throw new RuleException("CancellationClosed");
    }

    public static void ValidateStops(IReadOnlyCollection<StopChoice> routeStops, BookingRequest request,
        Direction direction, int universityId)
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
