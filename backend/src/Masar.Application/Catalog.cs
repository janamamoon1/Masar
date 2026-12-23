namespace Masar.Application;

public sealed record CatalogNameRequest(string Name, bool IsActive = true);
public sealed record UniversityView(int Id, string Name, bool IsActive);
public sealed record CityView(int Id, string Name, bool IsActive);

public sealed record StopRequest(string Name, int CityId, int? UniversityId = null,
    double? Latitude = null, double? Longitude = null, bool IsActive = true);

public sealed record StopView(int Id, string Name, int CityId, int? UniversityId,
    double? Latitude, double? Longitude, bool IsActive);
