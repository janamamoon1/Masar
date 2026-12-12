# MASAR backend

MASAR runs as a modular monolith with one controller-based ASP.NET Core API. The foundation has a single liveness endpoint. It can start without a database or credentials.

## Prerequisites

Install the stable .NET SDK selected in the repository's `global.json` (10.0.401 or a later 10.0.4xx patch). The first restore needs access to NuGet.org. Open `Masar.sln` in a Visual Studio version that supports .NET 10, or use the CLI.

## PostgreSQL development setup

Install PostgreSQL Server and its `psql` client for live connectivity checks. The local server should accept TCP connections on `localhost:5432`. The default test suite runs without PostgreSQL.

For a fresh local installation, connect to the `postgres` database as a PostgreSQL administrator and run the following in `psql`. Substitute the application role and development database names for the placeholders (MASAR defaults to `masar_app` and `masar_dev`). Skip creation when they already exist. The password prompt hides input.

```sql
CREATE ROLE "<app_role>" LOGIN;
\password "<app_role>"
CREATE DATABASE "<dev_database>";
GRANT CONNECT ON DATABASE "<dev_database>" TO "<app_role>";
```

From `backend`, configure the API project's Development User Secrets. Use the placeholders below as the connection-string format. To keep the actual password out of shell history, enter the setting through Visual Studio's **Manage User Secrets** editor.

```json
{
  "ConnectionStrings:DefaultConnection": "Host=<host>;Port=<port>;Database=<dev_database>;Username=<app_role>;Password=<password>"
}
```

For deployments, supply `ConnectionStrings__DefaultConnection` through the environment or a managed secret store.

Infrastructure uses EF Core and EF Core Relational 10.0.12 with the Npgsql EF Core provider 10.0.2. The API startup project references the private EF Core Design 10.0.12 package for tooling. All versions are managed centrally.

Run this opt-in connection check from `backend`. It uses the Development launch profile and the same scoped context as the API, opens a connection, and exits. Exit code 0 indicates success. Exit code 1 indicates missing configuration or a connection failure. The check runs no schema commands. The public `/health` endpoint is independent of this check.

```sh
dotnet run --project src/Masar.Api --launch-profile http -- --check-database
```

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
