using Masar.Domain;

namespace Masar.Application;

public enum ErrorKind { Invalid, Missing, Conflict, Forbidden, Declined, Unavailable }

public sealed class RuleException(string code, ErrorKind kind = ErrorKind.Conflict) : Exception(code)
{
    public ErrorKind Kind { get; } = kind;
}

public sealed record BusRequest(int OwnerId, string PlateNumber, int Capacity, bool IsActive = true, string? Name = null)
{
    public string ValidatePlate()
    {
        if (Capacity <= 0 || OwnerId <= 0)
            throw new RuleException("InvalidBus", ErrorKind.Invalid);

        var plate = PlateNumber?.Trim().ToUpperInvariant();
        if (string.IsNullOrEmpty(plate) || plate.Length > 32 || plate.Contains('\0') || Name?.Contains('\0') == true)
            throw new RuleException("InvalidPlate", ErrorKind.Invalid);

        return plate;
    }
}

public sealed record AddMember(int UserId);
public sealed record StaffRequest(int[] UserIds);
public sealed record Assignment(int TripId, int BusId, int RouteId, DateTimeOffset DepartureAt, TripStatus Status);
