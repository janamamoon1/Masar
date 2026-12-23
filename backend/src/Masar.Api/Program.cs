using System.Text.Json.Serialization;
using Masar.Application;
using Masar.Infrastructure;
using Masar.Api;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddDataProtection();
builder.Services.AddSingleton<ITicketTokens, TicketTokens>();
builder.Services.AddMasarIdentity();
builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter(allowIntegerValues: false));
    options.JsonSerializerOptions.RespectRequiredConstructorParameters = true;
});
builder.Services.AddApiDocumentation();

var checkDatabase = args is ["--check-database"];
var bootstrapAdmin = args is ["--provision-admin"];
if (checkDatabase || bootstrapAdmin)
{
    builder.Logging.ClearProviders();
}

await using var app = builder.Build();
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
app.UseAuthorization();
app.MapControllers();
app.Run();

public partial class Program { }
