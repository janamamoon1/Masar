using System.Security.Claims;
using System.Security.Cryptography.X509Certificates;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.RateLimiting;

namespace Masar.Api;

internal static class SecurityControls
{
    internal static void AddSecurityControls(this WebApplicationBuilder builder)
    {
        var protection = builder.Services.AddDataProtection();
        var config = builder.Configuration.GetSection("DataProtection");
        // Preserve existing QR redisplay unless a deployment explicitly changes its key repository or discriminator.
        if (!string.IsNullOrWhiteSpace(config["ApplicationName"]))
            protection.SetApplicationName(config["ApplicationName"]!);
        if (!string.IsNullOrWhiteSpace(config["CertificatePath"]) && string.IsNullOrWhiteSpace(config["KeyDirectory"]))
            throw new InvalidOperationException("Configure DataProtection:KeyDirectory with the PEM certificate.");
        if (config["KeyDirectory"] is { Length: > 0 } directory)
        {
            if (!Path.IsPathFullyQualified(directory) || !Directory.Exists(directory))
                throw new InvalidOperationException("DataProtection:KeyDirectory must be an existing absolute directory.");
            protection.PersistKeysToFileSystem(new DirectoryInfo(directory));
            // Non-interactive hosts may lack a Windows profile or a certificate store.
            if (config["CertificatePath"] is { Length: > 0 } path)
            {
                if (!Path.IsPathFullyQualified(path) || string.IsNullOrWhiteSpace(config["CertificatePassword"]) ||
                    !string.IsNullOrWhiteSpace(config["CertificateThumbprint"]))
                    throw new InvalidOperationException("Supply an absolute PEM path and secret instead of a thumbprint.");
                var certificate = X509Certificate2.CreateFromEncryptedPemFile(path, config["CertificatePassword"]);
                if (!certificate.HasPrivateKey)
                    throw new InvalidOperationException("Data Protection requires a certificate with its private key.");
                protection.ProtectKeysWithCertificate(certificate).UnprotectKeysWithAnyCertificate(certificate);
            }
            else if (config["CertificateThumbprint"] is { Length: > 0 } thumbprint)
                protection.ProtectKeysWithCertificate(thumbprint);
            else if (OperatingSystem.IsWindows())
                protection.ProtectKeysWithDpapi();
            else
                throw new InvalidOperationException("Configure a certificate for the shared key ring.");
        }

        // Hosting diagnostics include the raw query string. Binding and Identity debug events may contain PII.
        builder.Logging.AddFilter("Microsoft.AspNetCore.Hosting.Diagnostics", LogLevel.None)
            .AddFilter("Microsoft.AspNetCore.Mvc", LogLevel.Warning)
            .AddFilter("Microsoft.AspNetCore.Identity", LogLevel.Warning)
            .AddFilter("Microsoft.AspNetCore.Authentication", LogLevel.Warning)
            .AddFilter("Microsoft.EntityFrameworkCore", LogLevel.Warning)
            .AddFilter("Npgsql", LogLevel.Warning);

        builder.Services.AddRateLimiter(options =>
        {
            options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
            options.AddPolicy("scan", context => Partition(
                context.User.FindFirstValue(ClaimTypes.NameIdentifier) ?? ClientIp(context), 60));
            options.AddPolicy("login", context => Partition(ClientIp(context), 10));
            options.AddPolicy("register", context => Partition(ClientIp(context), 5));
        });
    }

    private static string ClientIp(HttpContext context) =>
        context.Connection.RemoteIpAddress?.MapToIPv6().ToString() ?? "unknown";

    private static RateLimitPartition<string> Partition(string key, int limit) =>
        RateLimitPartition.GetSlidingWindowLimiter(key, _ => new SlidingWindowRateLimiterOptions
        {
            PermitLimit = limit, Window = TimeSpan.FromMinutes(1), SegmentsPerWindow = 6, QueueLimit = 0
        });
}
