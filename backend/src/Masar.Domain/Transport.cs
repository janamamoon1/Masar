namespace Masar.Domain;

public enum Direction { Outbound, Return }
public enum TripStatus { Scheduled, InProgress, Completed, Cancelled }

public abstract class Entity
{
    public int Id { get; init; }
}

public sealed class Student : Entity
{
    public string? FullName { get; set; }
    public required int UserId { get; init; }
    public required int UniversityId { get; init; }
}

public sealed class University : Entity
{
    public required string Name { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class City : Entity
{
    public required string Name { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class Stop : Entity
{
    public required string Name { get; set; }
    public required int CityId { get; set; }
    public int? UniversityId { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class Route : Entity
{
    public string? Name { get; set; }
    public required int UniversityId { get; set; }
    public required Direction Direction { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class RouteStop : Entity
{
    public required int RouteId { get; init; }
    public required int StopId { get; init; }
    public required int StopOrder { get; init; }
    public required int ArrivalOffsetMinutes { get; init; }
    public Stop Stop { get; private set; } = null!;
}

public sealed class Bus : Entity
{
    public string? Name { get; set; }
    public required int OwnerId { get; set; }
    public required string PlateNumber { get; set; }
    public required int Capacity { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class BusMember
{
    public required int BusId { get; init; }
    public required int UserId { get; init; }
}

public sealed class TripStaff
{
    public required int TripId { get; init; }
    public required int UserId { get; init; }
}

public sealed class Trip : Entity
{
    public required int BusId { get; set; }
    public required int RouteId { get; set; }
    public Route Route { get; private set; } = null!;
    public Bus Bus { get; private set; } = null!;
    public required DateTimeOffset DepartureAt { get; set; }
    // Legacy records have no trustworthy scheduled end; new schedules require one.
    public DateTimeOffset? ArrivalAt { get; set; }
    public required int Capacity { get; set; }
    public required decimal Fare { get; set; }
    public int OccupiedSeats { get; set; }
    public TripStatus Status { get; set; }
    public DateTimeOffset? CancelledAt { get; set; }
    public string? CancellationReason { get; set; }
}
