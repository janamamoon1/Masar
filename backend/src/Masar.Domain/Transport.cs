namespace Masar.Domain;

public enum Direction { Outbound, Return }
public enum TripStatus { Scheduled, InProgress, Completed, Cancelled }

public abstract class Entity
{
    public Guid Id { get; init; } = Guid.CreateVersion7();
}

public sealed class Student : Entity
{
    public string? FullName { get; set; }
    public required Guid UserId { get; init; }
    public required Guid UniversityId { get; init; }
}

public sealed class University : Entity
{
    public required string Name { get; init; }
}

public sealed class City : Entity
{
    public required string Name { get; init; }
}

public sealed class Stop : Entity
{
    public required string Name { get; init; }
    public required Guid CityId { get; init; }
    public Guid? UniversityId { get; init; }
}

public sealed class Route : Entity
{
    public string? Name { get; set; }
    public required Guid UniversityId { get; init; }
    public required Direction Direction { get; init; }
}

public sealed class RouteStop : Entity
{
    public required Guid RouteId { get; init; }
    public required Guid StopId { get; init; }
    public required int StopOrder { get; init; }
    public required int ArrivalOffsetMinutes { get; init; }
    public Stop Stop { get; private set; } = null!;
}

public sealed class Bus : Entity
{
    public string? Name { get; set; }
    public required Guid OwnerId { get; set; }
    public required string PlateNumber { get; set; }
    public required int Capacity { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class BusMember
{
    public required Guid BusId { get; init; }
    public required Guid UserId { get; init; }
}

public sealed class TripStaff
{
    public required Guid TripId { get; init; }
    public required Guid UserId { get; init; }
}

public sealed class Trip : Entity
{
    public required Guid BusId { get; init; }
    public required Guid RouteId { get; init; }
    public Route Route { get; private set; } = null!;
    public Bus Bus { get; private set; } = null!;
    public required DateTimeOffset DepartureAt { get; init; }
    public required int Capacity { get; init; }
    public required decimal Fare { get; init; }
    public int OccupiedSeats { get; set; }
    public TripStatus Status { get; set; }
    public DateTimeOffset? CancelledAt { get; set; }
    public string? CancellationReason { get; set; }
}
