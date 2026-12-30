using System.Text.Json.Serialization;
using Masar.Application;
using Masar.Infrastructure;
using Masar.Api;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);
var demo = builder.Environment.IsEnvironment("Demo") &&
    bool.TryParse(builder.Configuration["MockPayment:Enabled"], out var enabled) && enabled;
builder.Services.AddInfrastructure(builder.Configuration,
    builder.Environment.IsDevelopment() || builder.Environment.IsEnvironment("Testing") || demo);
builder.AddSecurityControls();
builder.Services.AddSingleton<ITicketTokens, TicketTokens>();
builder.Services.AddMasarIdentity();
// OpenAPI uses HTTP JSON options while controllers use MVC JSON options.
static void ConfigureJson(System.Text.Json.JsonSerializerOptions options)
{
    options.Converters.Add(new JsonStringEnumConverter(allowIntegerValues: false));
    options.RespectRequiredConstructorParameters = true;
}
builder.Services.AddControllers().AddJsonOptions(options => ConfigureJson(options.JsonSerializerOptions));
builder.Services.ConfigureHttpJsonOptions(options => ConfigureJson(options.SerializerOptions));
builder.Services.AddApiDocumentation();

var checkDatabase = args is ["--check-database"];
var bootstrapAdmin = args is ["--provision-admin"];
var seedDemo = args is ["--seed-demo"];
if (checkDatabase || bootstrapAdmin || seedDemo)
{
    builder.Logging.ClearProviders();
}

await using var app = builder.Build();
if (seedDemo)
{
    if (!demo)
    {
        Console.Error.WriteLine("Seeding requires Demo with MockPayment:Enabled=true.");
        Environment.ExitCode = 1;
        return;
    }
    try
    {
        await DemoSeed.Run(app, app.Lifetime.ApplicationStopping);
    }
    catch (RuleException error)
    {
        Console.Error.WriteLine(error.Message);
        Environment.ExitCode = 1;
    }
    catch (Exception)
    {
        Console.Error.WriteLine("Demo setup failed. Check the dedicated database, keys and migrations.");
        Environment.ExitCode = 1;
    }
    return;
}
if (checkDatabase)
{
    Environment.ExitCode = await DatabaseConnectionCheck.RunAsync(app);
    return;
}

if (bootstrapAdmin)
{
    try
    {
        await using var scope = app.Services.CreateAsyncScope();
        var config = app.Configuration;
        await scope.ServiceProvider.GetRequiredService<UserService>().BootstrapAdministrator(
            config["BootstrapAdmin:Email"], config["BootstrapAdmin:PhoneNumber"], config["BootstrapAdmin:Password"],
            app.Lifetime.ApplicationStopping);
        Console.WriteLine("Initial administrator provisioned.");
    }
    catch (RuleException error)
    {
        Console.Error.WriteLine(error.Message);
        Environment.ExitCode = 1;
    }
    catch (Exception)
    {
        Console.Error.WriteLine("Administrator provisioning failed. Check database configuration and migrations.");
        Environment.ExitCode = 1;
    }
    return;
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.Use(ApiConfiguration.HandleRuleErrors);
app.UseAuthentication();
app.UseRateLimiter();
app.UseAuthorization();
app.MapControllers();
app.Run();

public partial class Program { }
