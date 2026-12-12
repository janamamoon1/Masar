using Masar.Infrastructure;
using Masar.Api;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddControllers();
builder.Services.AddOpenApi();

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

app.MapControllers();
app.Run();

public partial class Program { }
