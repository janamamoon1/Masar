using Masar.Domain;

namespace Masar.Application;

public sealed record ScanRequest(string QrToken)
{
    public override string ToString() => nameof(ScanRequest);
}
public sealed record ScanView(ScanResult Result, ScannedTicket? Ticket);

public sealed record ScannedTicket(Guid TicketNumber, string? StudentFullName, string? RouteName,
    Direction TravelDirection, DateTimeOffset DepartureAt, string BoardingStop, string AlightingStop,
    string? BusName, string BusPlateNumber, TicketStatus TicketStatus);
public sealed record ManifestStop(Guid RouteStopId, Guid StopId, string StopName, int StopOrder,
    DateTimeOffset ExpectedArrivalAt, int BoardingPassengerCount, int AlightingPassengerCount, bool ShouldStop);
