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
if (checkDatabase)
{
    builder.Logging.ClearProviders();
}

await using var app = builder.Build();
if (checkDatabase)
{
    Environment.ExitCode = await DatabaseConnectionCheck.RunAsync(app);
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
