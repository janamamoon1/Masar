# MASAR backend

## Final MVP handoff · 25 December 2026

Start with the [engineering handoff and acceptance matrix](HANDOFF.md), [complete frontend contract](API-CONTRACT.md), [isolated demo runbook](DEMO.md) and [management report](COMPLETION.md). The latest migration is `20261224214758_ConfigurableTicketWindows`. Keep the demo and integration databases separate.

Use `Demo` with explicit `MockPayment__Enabled=true` for the approved demonstration. Staging and Production reject both mock financial actions. Use `--no-launch-profile` or the published executable for deployment. The local HTTP launch profile selects Development.

MASAR MVP v2 sells scheduled university bus tickets through one controller-based ASP.NET Core API. See the [Backend 2 integration guide](TICKETING.md) and [glossary](GLOSSARY.md). Public liveness and Development documentation can start without a database or credentials.

The [ticketing guide](TICKETING.md) covers temporary reservations, mock payments, configurable cancellation and booking deadlines, pending refunds, time-limited single-use QR verification, the staff scan response and the InitialCreate baseline. Use a fresh database for the integer-ID schema. Keep any existing UUID-based developer database separate.

The [Arabic Backend 2 study guide](BACKEND2-GUIDE-AR.md) walks through the source files, Scalar scenarios, and integration with Backend 1.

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

Infrastructure uses EF Core, ASP.NET Core Identity and the Npgsql EF Core provider. The startup project references EF Core Design privately. All package versions are managed in Directory.Packages.props. Database creation and schema migration require additional privileges as described in the integration guide.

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

The default run covers ticket policies, host configuration, anonymous access and documentation. Set `MASAR_TEST_CONNECTION` to a dedicated PostgreSQL test connection before running the same commands for migration, concurrency and authenticated HTTP coverage. PostgreSQL tests are reported as skipped when unset.

## Local endpoints

The `http` launch profile selects Development and listens on port 5080.

| URL | Response |
| --- | --- |
| [Health](http://localhost:5080/health) | HTTP 200 with the plain-text body `Healthy` |
| [OpenAPI document](http://localhost:5080/openapi/v1.json) | Generated JSON document in Development |
| [Scalar API Reference](http://localhost:5080/scalar/v1) | Interactive API reference in Development |

## Transportation catalog (Task 1)

The catalog has three administrative resources, under `/api/v1/admin/universities`, `/api/v1/admin/cities`, and `/api/v1/admin/stops`. Each supports:

| Method | Path suffix | Result |
| --- | --- | --- |
| GET | none | List all records, including inactive ones |
| GET | /{id} | Read one record |
| POST | none | Create; returns 201 and a Location header |
| PUT | /{id} | Replace editable fields; returns the updated record |
| DELETE | /{id} | Deactivate; returns 204 without deleting the row |

All five operations require the existing Identity Admin role. University and city requests use `{ "name": "Example", "isActive": true }`. Stop requests use `{ "name": "Main Gate", "cityId": 1, "universityId": null, "latitude": 32.1, "longitude": 35.1, "isActive": true }`. The university and coordinates are optional, while the city is required. Coordinates must be both absent or both present. If omitted, isActive defaults to true; specify false on PUT to keep a record inactive.

Active lists are available at `GET /api/v1/catalog/universities` (public, for registration), `GET /api/v1/catalog/cities`, and `GET /api/v1/catalog/stops` (authenticated users with a Student record). An active stop is excluded if its city or associated university is inactive; parent deactivation does not change the stop's own activation flag. Reactivating the parent restores eligible stops. Admins can reactivate a record with PUT.

Names are trimmed, repeated whitespace collapsed, and limited to 200 characters. PostgreSQL unique indexes on normalized names reject duplicates case-insensitively, including inactive records. Stop uniqueness is scoped to city and optional university. A stop already referenced by a route cannot be reassigned to a different city or university, but its display name, coordinates, and activation can be edited. Historical foreign keys are retained; names are not immutable historical snapshots.

The additive TransportationCatalog migration leaves InitialCreate unchanged and defaults existing catalog records to active with unknown coordinates. Before applying the migration to a populated database, review existing duplicate names (including differences only in case or whitespace) in the same uniqueness scope: the new unique indexes will reject such data rather than silently merge/delete records. PostgreSQL 15+ is required for the nulls-not-distinct stop index. Apply migrations only to an intended database.

Run catalog-focused integration tests against a dedicated test database using the existing MASAR_TEST_CONNECTION setting:

```sh
dotnet test Masar.sln --filter FullyQualifiedName~Catalog
```

The fixture creates and drops a unique PostgreSQL schema for each test. It tests real JWT login, CRUD, active visibility, invalid references, coordinates, uniqueness under concurrent writes, and upgrade of existing referenced records.

## Routes and trip scheduling (Backend 1 — Group 2)

All paths below are relative to `/api/v1`. For live booking, payment, refund, staff and QR contracts see [TICKETING.md](TICKETING.md).

| Access | Method | Path | Response |
| --- | --- | --- | --- |
| Admin | GET | `/admin/routes` | Paginated routes (including inactive) |
| Admin | GET | `/admin/routes/{id}` | Route with ordered stops |
| Admin | POST | `/admin/routes` | 201, Location, route detail |
| Admin | PUT | `/admin/routes/{id}` | Replace itinerary before any trip references it |
| Admin | PUT | `/admin/routes/{id}/activation` | Set `isActive`; returns route detail |
| Admin | GET | `/admin/trips` | Paginated trips of all statuses |
| Admin | GET | `/admin/trips/{id}` | Trip details |
| Admin | GET | `/admin/trips/{id}/stops` | Ordered stops with expected arrival and boarding/alighting flags |
| Admin | POST | `/admin/trips` | 201, Location, scheduled trip |
| Admin | PUT | `/admin/trips/{id}` | Replace future scheduled trip details if history permits |
| Admin | POST | `/admin/trips/{id}/start` | Scheduled → InProgress |
| Admin | POST | `/admin/trips/{id}/complete` | InProgress → Completed, no refunds |
| Admin | POST | `/admin/trips/{id}/cancel` | Cancel before departure and queue refunds |
| Admin | GET, PUT | `/admin/trips/{id}/staff` | Existing staff assignment contract |
| Student | GET | `/routes` | Active routes with active catalog parents/stops |
| Student | GET | `/routes/{id}` | Active route and ordered stops |
| Student | GET | `/trips` | Future, scheduled, non-full trips with active bus and route/catalog |
| Student | GET | `/trips/{id}` | Trip details, including unavailable status and `isBookable` |
| Student | GET | `/trips/{id}/stops` | Ordered stops for the trip, including unavailable trips |

Student access requires an authenticated user with a Student record, not a matching university.
All admin endpoints require the existing `Admin` role. Route lists accept `universityId`,
`direction`, `page`, `pageSize`. Trip lists additionally accept `routeId` and `travelDate`
(`YYYY-MM-DD`, departure calendar day in **Asia/Hebron**); admin trips also accept `status`.
Pages are one-based, default to 20, maximum 100; response is
`{ "items": [...], "pageNumber": 1, "pageSize": 20, "hasMore": false }`.
Routes sort by name then ID; trips sort by departure then ID. `isBookable` and available seats
are current read-time values (not a seat reservation). Student lists exclude unavailable trips;
student detail reads may still show an unavailable trip and its status.

Create a route with an ordered stop configuration (illustrative IDs):

```json
{
  "name": "Village to Campus",
  "universityId": 1,
  "direction": "Outbound",
  "stops": [
    { "stopId": 1, "stopOrder": 0, "arrivalOffsetMinutes": 0 },
    { "stopId": 2, "stopOrder": 1, "arrivalOffsetMinutes": 35 }
  ]
}
```

The service sorts by `stopOrder`; positions need not be consecutive but must be unique
and nonnegative. Stop IDs must be unique, with at least two stops (no service-level maximum).
Offsets are nonnegative and non-decreasing. Configurations require active catalog parents and
stops. Outbound ends and Return begins at a matching university stop. Details include
`routeStopId` (use this ID when purchasing, not `stopId`), `canBoard` and `canAlight`
according to the existing ticket stop policy. All itinerary edits are protected by a route row
lock and are forbidden after any trip references the route, including completed or cancelled
trips. To change an in-use itinerary, create a new route. Activation is separate and does not
change itinerary IDs or cancel existing trips. Deactivation closes new sales and hides bookable
trips, while preserving tickets, manifests and historical IDs. Reactivation validates the itinerary.

Schedule a trip with explicit arrival and departure timestamps including time-zone offsets:

```json
{
  "routeId": 1,
  "busId": 2,
  "departureAt": "2027-01-15T07:00:00+02:00",
  "arrivalAt": "2027-01-15T07:35:00+02:00",
  "fare": 7.50,
  "capacity": 30
}
```

The service normalizes timestamps to UTC (PostgreSQL microsecond precision). Departure must
be future, arrival later and no earlier than the last scheduled stop offset. Fare is positive
and fits numeric(18,2) without rounding. Omit capacity to snapshot the bus capacity on creation;
capacity may be lower, never higher. Omitted capacity on update preserves the snapshot if the
bus is unchanged, or copies the new bus capacity on reassignment. A trip begins with zero
occupied seats. Fleet edits do not rewrite snapshots. Trip details provide route/university,
direction, bus name/plate, departure/arrival, fare, capacity, occupied, reserved and available seats, status
and `isBookable`. Booking captures the scheduled fare. Payment uses that stored fare.

Edits must be to future Scheduled trips; changes to route, bus, time, fare or capacity are
rejected during an active hold or after any payment attempt, ticket, scan or occupied seat. An explicitly supplied
legacy arrival time is allowed when all other information stays unchanged and validation
succeeds. Clear staff assignments before changing buses. Start and complete are explicit Admin
operations, not scheduled jobs: start may occur early or late and blocks new purchases;
completion does not change ticket, payment or refund records. Starting one trip is rejected if
another trip for the bus is currently InProgress. Only Scheduled and InProgress trips inside the ticket’s QR window can accept a scan.

### Concurrency and deployment

- Route updates lock the route row; catalog validation locks relevant cities, universities,
  and stops in sorted ID order with shared locks. Replacement of stops is transactional.
- Schedule writes acquire route, catalog, bus (old/new buses sorted by ID), then trip locks.
  Bus locks serialize overlap checks across routes and application instances. Non-cancelled
  known intervals are half-open `[departureAt, arrivalAt)`, allowing back-to-back service.
  Unknown active legacy ends conservatively block subsequent overlapping candidates.
- Start/complete follow existing fleet bus→trip order, then update status under the same
  trip row lock used by purchase, cancellation and scans. Route deactivation locks scheduled
  trips before making the route inactive. Existing ticket payment replay remains unchanged.
- Overlap protection assumes all scheduling writers use the service's bus lock. Direct SQL
  or a future writer bypassing it needs its own equivalent lock/constraint. The overlap check
  concerns scheduled intervals, not real-time vehicle tracking or delays.
- `20261223161847_RouteTripScheduling` is additive: adds route `IsActive` (default true),
  nullable trip `ArrivalAt`, direction and arrival checks, unique `(RouteId, StopId)` and
  compound bus/departure and route/departure indexes. Existing IDs, trip status, ticket,
  payment and financial records are untouched. InitialCreate and TransportationCatalog are unchanged.
- Existing trips have unknown arrival (`null`), not an invented duration. Review existing
  schedules and fill verified arrival times for future Scheduled trips through the API where
  possible. Unknown active intervals can block booking new schedules for the same vehicle;
  conflicting legacy rows may need an explicitly reviewed data-repair plan. Review duplicate
  `(RouteId, StopId)` rows and invalid route directions before applying the migration: the
  migration rejects them rather than silently rewriting historical data. Do not run it against
  an existing developer database without explicit approval. Legacy trips remain readable and
  the existing ticketing operations remain usable; new schedules require a real arrival time.

Run the group tests with a dedicated PostgreSQL test connection (`MASAR_TEST_CONNECTION`):

```sh
dotnet test Masar.sln --filter "FullyQualifiedName~TransportTests|FullyQualifiedName~SchedulingQueryTests|FullyQualifiedName~ApiAccessTests"
```

The existing fixture uses a unique disposable PostgreSQL schema per test, including migration
and concurrency checks. The `SchedulingQueryTests` additionally compile real Npgsql queries
without connecting to a database. Run the complete suite for regressions.

## Users and administration (Backend 1 — Group 3)

See [Users and administration API contracts](USERS-ADMINISTRATION.md) for
atomic student registration, self-service profiles, admin user provisioning,
activation and role management, initial Admin bootstrap, paginated operational
reads, dashboard, settings management, additive migration and test instructions.
