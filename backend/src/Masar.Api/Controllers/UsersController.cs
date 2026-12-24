using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Route("api/v1/students/me")]
public sealed class StudentProfileController(UserService service) : ApiController
{
    [HttpGet]
    public Task<StudentProfileView> Profile(CancellationToken ct) => service.Profile(UserId, ct);

    [HttpPut]
    public Task<StudentProfileView> Update(UpdateStudentProfileRequest request, CancellationToken ct) =>
        service.UpdateProfile(UserId, request, ct);
}

[Authorize(Roles = MasarRoles.Admin)]
[Route("api/v1/admin/users")]
public sealed class UsersController(UserService service) : ApiController
{
    [HttpGet]
    public Task<Page<UserView>> List(CancellationToken ct, string? search = null, string? role = null,
        bool? isActive = null, int page = 1, int pageSize = 20) =>
        service.List(search, role, isActive, page, pageSize, ct);

    [HttpGet("{id:int}")]
    public Task<UserView> Details(int id, CancellationToken ct) => service.Details(id, ct);

    [HttpPost]
    [ProducesResponseType<UserView>(StatusCodes.Status201Created)]
    public async Task<ActionResult<UserView>> Provision(ProvisionUserRequest request, CancellationToken ct)
    {
        var user = await service.Provision(UserId, request, ct);
        return CreatedAtAction(nameof(Details), new { id = user.Id }, user);
    }

    [HttpPut("{id:int}/activation")]
    public Task<UserView> Activate(int id, UserActivationRequest request, CancellationToken ct) =>
        service.Activate(UserId, id, request.IsActive, ct);

    [HttpPut("{id:int}/roles")]
    public Task<UserView> ReplaceRoles(int id, UserRolesRequest request, CancellationToken ct) =>
        service.ReplaceRoles(UserId, id, request, ct);
}
