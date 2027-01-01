using System.Text.Json.Serialization;
using Masar.Domain;

namespace Masar.Application;

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record ScanRequest(string QrToken)
{
    public override string ToString() => nameof(ScanRequest);
}
public sealed record ScanView(ScanResult Result, ScannedTicket? Ticket);

public sealed record ScannedTicket(int TicketNumber, string? StudentFullName, string? RouteName,
    Direction TravelDirection, DateTimeOffset DepartureAt, string BoardingStop, string AlightingStop,
    string? BusName, string BusPlateNumber, TicketStatus TicketStatus);
public sealed record ManifestPassenger(int TicketNumber, string? StudentFullName, int BoardingRouteStopId,
    int AlightingRouteStopId, TicketStatus Status);
public sealed record ManifestStop(int RouteStopId, int StopId, string StopName, int StopOrder,
    DateTimeOffset ExpectedArrivalAt, int BoardingPassengerCount, int AlightingPassengerCount, bool ShouldStop);
