using System.Text.Json.Serialization;
using Masar.Domain;

namespace Masar.Application;

public sealed record AdminTicketView(int Id, int StudentId, int TripId, int PaymentId,
    int BoardingRouteStopId, int AlightingRouteStopId, decimal Fare, TicketStatus Status,
    DateTimeOffset IssuedAt, DateTimeOffset? UsedAt, DateTimeOffset? CancelledAt,
    string? StudentName, PaymentStatus PaymentStatus, decimal? RefundAmount, RefundStatus? RefundStatus)
{
    public int TicketNumber => Id;
}

public sealed record AdminPaymentView(int Id, int StudentId, int TripId, int? TicketId,
    int? BookingId, decimal Amount, PaymentStatus Status, DateTimeOffset CreatedAt,
    DateTimeOffset? RefundedAt, string? FailureCode, string? StudentName, decimal? TicketPrice,
    decimal? RefundAmount, RefundStatus? RefundStatus)
{
    public int? TicketNumber => TicketId;
}

public sealed record AdminScanView(int Id, int? TicketId, int TripId, int StaffId,
    ScanResult Result, DateTimeOffset ScannedAt);

public sealed record AdminRefundView(int Id, int PaymentId, int TripId, int StudentId, string? StudentName,
    int TicketNumber, decimal TicketPrice, PaymentStatus PaymentStatus, decimal Amount, RefundStatus Status,
    DateTimeOffset CreatedAt, int? ProcessedById, DateTimeOffset? RefundedAt);

public sealed record AdminAuditView(int Id, int ActorId, string Action, int ResourceId,
    int? SubjectUserId, DateTimeOffset CreatedAt);

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record SystemSettingsView(int CancellationLeadMinutes, int SalesLeadMinutes, int HoldMinutes,
    int QrOpeningMinutes, int QrClosingMinutes)
{
    public void Validate()
    {
        if (HoldMinutes <= 0 || SalesLeadMinutes < 0 || CancellationLeadMinutes < 0 ||
            QrOpeningMinutes < 0 || QrClosingMinutes < 0 || (QrOpeningMinutes == 0 && QrClosingMinutes == 0))
            throw new RuleException("InvalidSettings", ErrorKind.Invalid);
    }
}

public sealed record StatusCount<T>(T Status, int Count);

public sealed record DashboardSummary(int Users, int ActiveUsers, int Students, int ActiveBuses,
    List<StatusCount<TripStatus>> Trips, List<StatusCount<TicketStatus>> Tickets,
    List<StatusCount<PaymentStatus>> Payments, List<StatusCount<ScanResult>> Scans,
    List<StatusCount<RefundStatus>> Refunds, int AuditLogs);
