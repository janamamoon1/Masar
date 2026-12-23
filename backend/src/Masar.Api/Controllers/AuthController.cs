using Masar.Application;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

public sealed record LoginRequest(string UserName, string Password)
{
    public override string ToString() => nameof(LoginRequest);
}

[ApiController]
[Route("api/v1/auth")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public sealed class AuthController(AccessTokens tokens) : ControllerBase
{
    [AllowAnonymous]
    [HttpPost("register")]
    public async Task<ActionResult<StudentProfileView>> Register(RegisterStudentRequest request,
        [FromServices] UserService service, CancellationToken ct)
    {
        var profile = await service.Register(request, ct);
        return StatusCode(StatusCodes.Status201Created, profile);
    }

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<ActionResult<AccessToken>> Login(LoginRequest request, CancellationToken ct)
    {
        if (!tokens.Enabled)
            return StatusCode(StatusCodes.Status503ServiceUnavailable);
        var signIn = HttpContext.RequestServices.GetRequiredService<SignInManager<IdentityUser<int>>>();
        var user = await signIn.UserManager.FindByNameAsync(request.UserName);
        if (user?.SecurityStamp == null || user.TwoFactorEnabled ||
            !await HttpContext.RequestServices.GetRequiredService<AppDbContext>().Users
                .AnyAsync(u => u.Id == user.Id && EF.Property<bool>(u, "IsActive"), ct))
            return Unauthorized();
        var result = await signIn.CheckPasswordSignInAsync(user, request.Password, lockoutOnFailure: true);
        if (!result.Succeeded)
            return Unauthorized();
        return tokens.Issue(user);
    }
}
