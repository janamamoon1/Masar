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
    [HttpPost("login")]
    public async Task<ActionResult<AccessToken>> Login(LoginRequest request)
    {
        if (!tokens.Enabled)
            return StatusCode(StatusCodes.Status503ServiceUnavailable);
        var signIn = HttpContext.RequestServices.GetRequiredService<SignInManager<IdentityUser<Guid>>>();
        var user = await signIn.UserManager.FindByNameAsync(request.UserName);
        if (user?.SecurityStamp == null || user.TwoFactorEnabled)
            return Unauthorized();
        var result = await signIn.CheckPasswordSignInAsync(user, request.Password, lockoutOnFailure: true);
        if (!result.Succeeded)
            return Unauthorized();
        return tokens.Issue(user);
    }
}
