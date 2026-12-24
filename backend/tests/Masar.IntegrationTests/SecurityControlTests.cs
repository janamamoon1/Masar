using System.Collections.Concurrent;
using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using Masar.Api;
using Masar.Api.Controllers;
using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Xunit;

namespace Masar.IntegrationTests;

public sealed class SecurityControlTests
{
    [Fact]
    public async Task AuthAndScanRateLimitsAreIndependentAndRejectWithoutQueuing()
    {
        using var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(b =>
            b.UseSetting("Jwt:SigningKey", "").UseSetting("ConnectionStrings:DefaultConnection", "Host=example.invalid;Database=validation_only"));
        using var client = factory.CreateClient();
        async Task Verify(string route, int allowed, HttpStatusCode status)
        {
            for (var i = 0; i <= allowed; i++)
            {
                using var response = await client.PostAsJsonAsync("/api/v1/" + route, new { });
                Assert.Equal(i == allowed ? HttpStatusCode.TooManyRequests : status, response.StatusCode);
            }
        }
        await Verify("auth/login", 10, HttpStatusCode.BadRequest);
        await Verify("auth/register", 5, HttpStatusCode.BadRequest);
        await Verify("staff/trips/1/scan", 60, HttpStatusCode.Unauthorized);
    }

    [Theory]
    [InlineData("Production")]
    [InlineData("Staging")]
    [InlineData("Unknown")]
    public async Task SimulationIsDisabledOutsideDevelopmentAndTesting(string environment)
    {
        using var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(b =>
            b.UseEnvironment(environment).UseSetting("MockPayment:Enabled", "true"));
        var provider = factory.Services.GetRequiredService<IPaymentProvider>();
        var error = await Assert.ThrowsAsync<RuleException>(() => provider.Charge(1m, default));
        Assert.Equal(ErrorKind.Unavailable, error.Kind);
    }

    [Fact]
    public void QrRedisplayRequiresSameKeyRingAndApplicationName()
    {
        var root = Directory.CreateTempSubdirectory("masar-keys-");
        try
        {
            TicketTokens Restart(string name) =>
                new(DataProtectionProvider.Create(root, builder => builder.SetApplicationName(name)));
            var first = Restart("test");
            var issued = first.Create();
            var token = first.Reveal(issued.Protected);
            Assert.Equal(43, token.Length);
            Assert.NotEqual(token, first.Reveal(first.Create().Protected));
            var restarted = Restart("test");
            Assert.Equal(token, restarted.Reveal(issued.Protected));
            Assert.Equal(issued.Hash, restarted.Hash(token));
            Assert.Throws<CryptographicException>(() => Restart("other").Reveal(issued.Protected));
        }
        finally { root.Delete(true); }
    }

    [Fact]
    public void EncryptedPemKeyRingCanRedisplayQrAfterHostRestart()
    {
        var root = Directory.CreateTempSubdirectory("masar-demo-keys-");
        try
        {
            using var rsa = RSA.Create(2048);
            var request = new CertificateRequest("CN=Masar Test", rsa, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
            using var certificate = request.CreateSelfSigned(DateTimeOffset.UtcNow.AddMinutes(-1), DateTimeOffset.UtcNow.AddDays(1));
            var password = Convert.ToHexString(RandomNumberGenerator.GetBytes(32));
            var path = Path.Combine(root.FullName, "test.pem");
            File.WriteAllLines(path, [certificate.ExportCertificatePem(), rsa.ExportEncryptedPkcs8PrivateKeyPem(password,
                new PbeParameters(PbeEncryptionAlgorithm.Aes256Cbc, HashAlgorithmName.SHA256, 100000))]);
            WebApplicationFactory<Program> Host() => new WebApplicationFactory<Program>().WithWebHostBuilder(b =>
                b.UseEnvironment("Demo").UseSetting("DataProtection:ApplicationName", "demo-test")
                    .UseSetting("DataProtection:KeyDirectory", root.FullName)
                    .UseSetting("DataProtection:CertificateThumbprint", "")
                    .UseSetting("DataProtection:CertificatePath", path)
                    .UseSetting("DataProtection:CertificatePassword", password));
            (string Hash, string Protected) issued;
            using (var host = Host())
                issued = host.Services.GetRequiredService<ITicketTokens>().Create();
            using var restarted = Host();
            var tokens = restarted.Services.GetRequiredService<ITicketTokens>();
            Assert.Equal(issued.Hash, tokens.Hash(tokens.Reveal(issued.Protected)));
            Assert.Contains("encryptedSecret", File.ReadAllText(Assert.Single(Directory.GetFiles(root.FullName, "key-*.xml"))));
        }
        finally { root.Delete(true); }
    }

    [Fact]
    public async Task RequestDiagnosticsExcludeQrPasswordAndBearerValues()
    {
        var logs = new Capture();
        using var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(b => b
            .UseSetting("Jwt:SigningKey", "").UseSetting("ConnectionStrings:DefaultConnection", "")
            .UseSetting("Logging:LogLevel:Default", "Trace")
            .ConfigureLogging(logging => logging.ClearProviders().AddProvider(logs).SetMinimumLevel(LogLevel.Trace)));
        using var client = factory.CreateClient();
        var token = Convert.ToHexString(RandomNumberGenerator.GetBytes(32))[..43];
        var password = Guid.NewGuid().ToString();
        var bearer = Guid.NewGuid().ToString();
        client.DefaultRequestHeaders.Authorization = new("Bearer", bearer);
        using var scan = await client.PostAsJsonAsync($"/api/v1/staff/trips/1/scan?qrToken={token}", new ScanRequest(token));
        using var login = await client.PostAsJsonAsync("/api/v1/auth/login", new LoginRequest("test", password));
        Assert.Equal(HttpStatusCode.Unauthorized, scan.StatusCode);
        Assert.Equal(HttpStatusCode.ServiceUnavailable, login.StatusCode);
        Assert.DoesNotContain(token, new ScanRequest(token).ToString());
        Assert.DoesNotContain(password, new LoginRequest("test", password).ToString());
        Assert.DoesNotContain(token, new PaymentRequest(token).ToString());
        Assert.NotEmpty(logs.Messages);
        Assert.DoesNotContain(logs.Messages, text => text.Contains(token) || text.Contains(password) || text.Contains(bearer));
    }

    internal sealed class Capture : ILoggerProvider, ILogger
    {
        public ConcurrentQueue<string> Messages { get; } = new();
        public ILogger CreateLogger(string categoryName) => this;
        public void Dispose() { }
        public bool IsEnabled(LogLevel level) => true;
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public void Log<TState>(LogLevel level, EventId id, TState state, Exception? exception,
            Func<TState, Exception?, string> formatter) => Messages.Enqueue(formatter(state, exception) + exception);
    }

    [Fact]
    public async Task OpenApiDescribesCreatedAndNoContentAndExcludesWalletOperations()
    {
        using var host = new WebApplicationFactory<Program>();
        using var client = host.CreateClient();
        using var document = JsonDocument.Parse(await client.GetStringAsync("/openapi/v1.json"));
        var schemas = document.RootElement.GetProperty("components").GetProperty("schemas");
        foreach (var type in new[] { "Direction", "PaymentStatus", "RefundStatus", "ScanResult", "TicketStatus", "TripStatus" })
        {
            var schema = schemas.GetProperty(type);
            var values = schema.GetProperty("enum").EnumerateArray().Where(v => v.ValueKind != JsonValueKind.Null);
            Assert.NotEmpty(values);
            Assert.All(values, value => Assert.Equal(JsonValueKind.String, value.ValueKind));
        }
        var paths = document.RootElement.GetProperty("paths");
        Assert.DoesNotContain("wallet", paths.GetRawText(), StringComparison.OrdinalIgnoreCase);
        foreach (var path in new[] { "auth/register", "admin/users", "admin/routes", "admin/trips", "admin/buses",
            "admin/stops", "admin/cities", "admin/universities" })
            Assert.True(paths.GetProperty("/api/v1/" + path).GetProperty("post").GetProperty("responses").TryGetProperty("201", out _));
        Assert.True(paths.GetProperty("/api/v1/admin/trips/{id}/cancel").GetProperty("post")
            .GetProperty("responses").TryGetProperty("204", out _));
    }
}
