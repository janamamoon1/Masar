using Masar.Domain;

namespace Masar.Application;

public enum ErrorKind { Invalid, Missing, Conflict, Forbidden, Declined }

public sealed class RuleException(string code, ErrorKind kind = ErrorKind.Conflict) : Exception(code)
{
    public ErrorKind Kind { get; } = kind;
}

public sealed record BusRequest(Guid OwnerId, string PlateNumber, int Capacity, bool IsActive = true, string? Name = null)
{
    public string ValidatePlate()
    {
        if (Capacity <= 0 || OwnerId == Guid.Empty)
            throw new RuleException("InvalidBus", ErrorKind.Invalid);

        var plate = PlateNumber?.Trim().ToUpperInvariant();
        if (string.IsNullOrEmpty(plate) || plate.Length > 32)
            throw new RuleException("InvalidPlate", ErrorKind.Invalid);

        return plate;
    }
}

public sealed record AddMember(Guid UserId);
public sealed record StaffRequest(Guid[] UserIds);
public sealed record Assignment(Guid TripId, Guid BusId, Guid RouteId, DateTimeOffset DepartureAt, TripStatus Status);
