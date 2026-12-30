using Masar.Domain;

namespace Masar.Application;

public sealed record RouteStopRequest(int StopId, int StopOrder, int ArrivalOffsetMinutes);
public sealed record RouteRequest(string Name, int UniversityId, Direction Direction, RouteStopRequest[] Stops);
public sealed record RouteActivationRequest(bool IsActive);
public sealed record RouteSummary(int Id, string? Name, int UniversityId, Direction Direction, bool IsActive);
public sealed record RouteStopView(int RouteStopId, int StopId, string StopName, int StopOrder,
    int ArrivalOffsetMinutes, int? UniversityId, bool CanBoard, bool CanAlight);
public sealed record RouteView(int Id, string? Name, int UniversityId, Direction Direction, bool IsActive,
    List<RouteStopView> Stops);

public sealed record ScheduleTripRequest(int RouteId, int BusId, DateTimeOffset DepartureAt,
    DateTimeOffset ArrivalAt, decimal Fare, int? Capacity = null);
public sealed record TripView(int Id, int RouteId, string? RouteName, int UniversityId, Direction Direction,
    int BusId, string? BusName, string BusPlateNumber, DateTimeOffset DepartureAt, DateTimeOffset? ArrivalAt,
    decimal Fare, int Capacity, int OccupiedSeats, int AvailableSeats, TripStatus Status, bool IsBookable, int ReservedSeats);
public sealed record TripStopView(int RouteStopId, int StopId, string StopName, int StopOrder,
    int ArrivalOffsetMinutes, DateTimeOffset ExpectedArrivalAt, bool CanBoard, bool CanAlight);
public sealed record Page<T>(List<T> Items, int PageNumber, int PageSize, bool HasMore);
