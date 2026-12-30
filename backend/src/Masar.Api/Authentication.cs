using System.Globalization;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Masar.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

namespace Masar.Api;

public sealed record AccessToken(string Token, DateTimeOffset ExpiresAt)
{
    public override string ToString() => nameof(AccessToken);
}

public sealed class AccessTokens(IConfiguration config)
{
    private const string Issuer = "Masar.Api";
    private const string Audience = "Masar.Client";
    private readonly SymmetricSecurityKey? key = ReadKey(config["Jwt:SigningKey"]);

    private static SymmetricSecurityKey? ReadKey(string? secret)
    {
        if (string.IsNullOrWhiteSpace(secret))
            return null;
        var bytes = Convert.FromBase64String(secret);
        if (bytes.Length < 32)
            throw new InvalidOperationException("Jwt:SigningKey requires at least 32 random bytes.");
        return new SymmetricSecurityKey(bytes);
    }

    public bool Enabled => key != null;

    internal TokenValidationParameters Validation => new()
    {
        ValidIssuer = Issuer, ValidAudience = Audience, IssuerSigningKey = key,
        ValidateIssuer = true, ValidateAudience = true, ValidateIssuerSigningKey = true,
        ValidateLifetime = true, RequireExpirationTime = true, RequireSignedTokens = true,
        ClockSkew = TimeSpan.Zero, ValidAlgorithms = [SecurityAlgorithms.HmacSha256]
    };

    internal static string Stamp(IdentityUser<int> user) =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(user.SecurityStamp!)));

    public AccessToken Issue(IdentityUser<int> user)
    {
        var expiry = DateTimeOffset.UtcNow.AddMinutes(30);
        var token = new JsonWebTokenHandler().CreateToken(new SecurityTokenDescriptor
        {
            Issuer = Issuer, Audience = Audience, Expires = expiry.UtcDateTime,
            SigningCredentials = new SigningCredentials(key!, SecurityAlgorithms.HmacSha256),
            Claims = new Dictionary<string, object> { ["sub"] = user.Id.ToString(CultureInfo.InvariantCulture), ["stamp"] = Stamp(user) }
        });
        return new AccessToken(token, expiry);
    }
}

internal static class Authentication
{
    internal static void AddMasarIdentity(this IServiceCollection services)
    {
        services.AddIdentityCore<IdentityUser<int>>()
            .AddRoles<IdentityRole<int>>()
            .AddEntityFrameworkStores<AppDbContext>()
            .AddSignInManager();
        services.AddSingleton<AccessTokens>();
        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer();
        services.AddOptions<JwtBearerOptions>(JwtBearerDefaults.AuthenticationScheme)
            .Configure<AccessTokens>((options, tokens) =>
            {
                options.MapInboundClaims = false;
                options.IncludeErrorDetails = false;
                options.TokenValidationParameters = tokens.Validation;
                options.Events.OnTokenValidated = ValidateUser;
            });
        services.AddAuthorization();
    }

    private static async Task ValidateUser(TokenValidatedContext context)
    {
        var subject = context.Principal?.FindFirstValue("sub");
        if (!int.TryParse(subject, NumberStyles.None, CultureInfo.InvariantCulture, out var id) || id <= 0)
        {
            context.Fail("Invalid subject");
            return;
        }
        var users = context.HttpContext.RequestServices.GetRequiredService<UserManager<IdentityUser<int>>>();
        var user = await users.FindByIdAsync(id.ToString(CultureInfo.InvariantCulture));
        if (user?.SecurityStamp == null || await users.IsLockedOutAsync(user) ||
            !await context.HttpContext.RequestServices.GetRequiredService<AppDbContext>().Users
                .AnyAsync(u => u.Id == id && EF.Property<bool>(u, "IsActive"), context.HttpContext.RequestAborted) ||
            context.Principal!.FindFirstValue("stamp") != AccessTokens.Stamp(user))
        {
            context.Fail("Invalid account");
            return;
        }

        // Rebuild authorization from current Identity roles so removals take effect immediately.
        var identity = new ClaimsIdentity(JwtBearerDefaults.AuthenticationScheme);
        identity.AddClaim(new Claim(ClaimTypes.NameIdentifier, id.ToString(CultureInfo.InvariantCulture)));
        foreach (var role in await users.GetRolesAsync(user))
            identity.AddClaim(new Claim(ClaimTypes.Role, role));
        // Do not combine a pre-change stamp with freshly granted roles if administration
        // commits between the Identity user and role reads.
        if (!await context.HttpContext.RequestServices.GetRequiredService<AppDbContext>().Users
            .AnyAsync(u => u.Id == id && u.SecurityStamp == user.SecurityStamp && EF.Property<bool>(u, "IsActive"),
                context.HttpContext.RequestAborted))
        {
            context.Fail("Invalid account");
            return;
        }
        context.Principal = new ClaimsPrincipal(identity);
    }
}
