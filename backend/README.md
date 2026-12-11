# MASAR backend

MASAR runs as a modular monolith with one controller-based ASP.NET Core API. The foundation has a single liveness endpoint. It can start without a database or credentials.

## Prerequisites

Install the stable .NET SDK selected in the repository's `global.json` (10.0.401 or a later 10.0.4xx patch). The first restore needs access to NuGet.org. Open `Masar.sln` in a Visual Studio version that supports .NET 10, or use the CLI.

## Projects and boundaries

| Project | Responsibility | Direct project references |
| --- | --- | --- |
| src/Masar.Domain | Business rules and entities as features are approved | None |
| src/Masar.Application | Application use cases | Domain |
| src/Masar.Infrastructure | Persistence and external service implementations | Application, Domain |
| src/Masar.Api | HTTP controllers and the composition root | Application, Infrastructure |
| tests/Masar.UnitTests | Isolated tests of domain and application behavior | Domain, Application |
| tests/Masar.IntegrationTests | HTTP tests against the API host | Api |

Keep references in these directions. The inner layers build independently of the web host and persistence. Define NuGet versions once in `Directory.Packages.props`.

## Build, test, and run

From the repository root, run the following commands.

```sh
cd backend
dotnet restore Masar.sln
dotnet build Masar.sln --no-restore
dotnet test Masar.sln --no-build
dotnet run --project src/Masar.Api --launch-profile http
```

The integration smoke test starts the API in memory and checks the health response. The unit suite will gain tests with the first domain or application behavior.

## Local endpoints

The `http` launch profile selects Development and listens on port 5080.

| URL | Response |
| --- | --- |
| [Health](http://localhost:5080/health) | HTTP 200 with the plain-text body `Healthy` |
| [OpenAPI document](http://localhost:5080/openapi/v1.json) | Generated JSON document in Development |
| [Scalar API Reference](http://localhost:5080/scalar/v1) | Interactive API reference in Development |
