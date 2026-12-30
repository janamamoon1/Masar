using System.Text.Json.Serialization;

namespace Masar.Application;

public static class MasarRoles
{
    public const string Admin = "Admin";
    public const string Student = "Student";
    public const string BusOwner = "BusOwner";
    public const string BusStaff = "BusStaff";
    public static bool IsKnown(string? role) => role is Admin or Student or BusOwner or BusStaff;
}

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record RegisterStudentRequest(string FullName, string Email, string PhoneNumber, string Password,
    int UniversityId)
{
    public override string ToString() => nameof(RegisterStudentRequest);
}

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record UpdateStudentProfileRequest(string FullName, string PhoneNumber);

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record ProvisionUserRequest(string Email, string PhoneNumber, string Password, string Role)
{
    public override string ToString() => nameof(ProvisionUserRequest);
}

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record UserActivationRequest(bool IsActive);

[JsonUnmappedMemberHandling(JsonUnmappedMemberHandling.Disallow)]
public sealed record UserRolesRequest(string[] Roles);

public sealed record StudentProfileView(int Id, int UserId, string? FullName, string? Email,
    string? PhoneNumber, int UniversityId);

public sealed record UserView(int Id, string? UserName, string? Email, string? PhoneNumber, bool IsActive,
    int? StudentId, string? FullName, int? UniversityId, List<string> Roles);
