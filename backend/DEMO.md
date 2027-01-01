# MASAR • Isolated demonstration and deployment runbook

Run from `backend` with the pinned .NET 10 SDK, EF Core 10 tools and PostgreSQL 15+ for the null-equal unique index. The audit used PostgreSQL 19.0. Use a clean disposable database for each fresh scenario. Keep all developer, production and integration test connections separate.

## 1. Establish the target

| Host environment | Mock charge and administrative refund | Seed command | OpenAPI and Scalar |
| --- | --- | --- | --- |
| Development | Enabled | Refused | Available |
| Testing | Enabled | Refused | Hidden |
| Demo | Require `MockPayment__Enabled=true` | Same opt-in and database name ending in `_demo` | Hidden |
| Staging, Production, other | Disabled even if the flag is set | Refused | Hidden |

Use the isolated **Demo** environment for the staging demonstration. Never change a real production site's environment to enable testing. Limit deployment configuration access, keep secrets separate and restrict Demo to the intended audience. Environment and flag are the simulation gate. The database-name check applies to seeding only. Production supports no substitute financial provider.

Set `DOTNET_ENVIRONMENT=Demo`. Keep `ASPNETCORE_ENVIRONMENT` consistent if set. Use `MockPayment__Enabled=true` and `MockPayment__Decline=false`. Keep these settings in the service environment and disable launch profiles. A local Development profile also enables simulations and documentation.

Create a dedicated database such as `masar_review_demo`. Use an authorized migration identity with schema creation rights. Use a separate runtime identity with CONNECT, schema USAGE, appropriate table SELECT/INSERT/UPDATE/DELETE and sequence USAGE permissions. Restrict DELETE to tables the service actually replaces or removes, such as assignment and membership joins. Keep financial and historical records protected. Configure the intended schema consistently. Confirm the target name, server, role, backup and restore plan before applying changes.

Provide `ConnectionStrings__DefaultConnection` externally. A networked example with placeholders follows.

```text
Host=<db-fqdn>;Port=5432;Database=masar_review_demo;Username=<role>;Password=<injected>;SSL Mode=VerifyFull;Root Certificate=<trusted-ca-file>
```

## 2. Configure secrets and transport

- Use a unique `Jwt__SigningKey` per environment, base64 encoding at least 32 random bytes. Keep the same key across replicas of one environment. Rotating this single key invalidates existing tokens.
- Precreate a protected absolute `DataProtection__KeyDirectory`. Persist and back it up. Configure a stable `DataProtection__ApplicationName` shared by replicas of the same deployment. Preserve the prior discriminator when upgrading. Losing the ring or changing this name breaks historical QR redisplay.
- For shared storage use `DataProtection__CertificateThumbprint` with an accessible certificate and private key, or `DataProtection__CertificatePath` pointing to an absolute PEM file containing the RSA certificate and encrypted PKCS#8 private key. Supply `DataProtection__CertificatePassword` through a secret store for PEM. Use one option at a time. Keep the PEM separate from the key ring and protect it with filesystem permissions. Retain the ability to decrypt old keys during rotation. Rehearse rotation and restore before changing certificates. A Windows-only single identity with a loaded profile may use DPAPI for a configured directory without a certificate. The sandbox profile could not use DPAPI.
- Use HTTPS-only ingress or a TLS-only Kestrel binding. Block cleartext access and restrict direct backend access. This API does not force HTTPS or configure CORS. Prefer a same-origin reverse proxy for the frontend. Test any separately approved exact-origin policy before cross-origin access. Protect trusted proxy boundaries, client IP handling, request sizes and distributed throttling. Avoid logging URLs with secrets, authorization headers, request/response bodies and connection strings. The application does not configure forwarded-header processing.
- Keep all secrets out of the repository, shell arguments, build logs and client bundles. Use a secret manager for deployed instances. Remove bootstrap and seed inputs after use.

## 3. Apply the schema, then establish the first Admin

Use a fresh integer baseline or a compatible existing integer history. Never run this chain over a GUID database. See [compatibility and preflight checks](HANDOFF.md#database-and-migration-history).

```sh
dotnet restore Masar.sln
dotnet build Masar.sln -c Release --no-restore
dotnet ef migrations has-pending-model-changes --no-build -c AppDbContext --configuration Release --project src/Masar.Infrastructure --startup-project src/Masar.Api
dotnet ef migrations script --idempotent --no-build --configuration Release --project src/Masar.Infrastructure --startup-project src/Masar.Api --output masar-reviewed.sql
```

Review the generated SQL, take a backup, pause incompatible writers and apply the script using a secure connection to the confirmed target. For example, configure the PostgreSQL client securely and check `SELECT current_database(), current_schema(), current_user` before `psql -X -v ON_ERROR_STOP=1 -f masar-reviewed.sql`. Verify all six history entries. No startup migration runs. Restore a backup or prepare a reviewed forward repair if necessary. Down migrations can discard bookings/refunds or reject longer holds.

Switch to runtime credentials. Inject `BootstrapAdmin__Email`, `BootstrapAdmin__PhoneNumber` and `BootstrapAdmin__Password` for the first account. Use a separate unique secret meeting Identity policy. The first command only checks connectivity. The second fails if an Admin membership already exists. Remove bootstrap secrets afterward.

```sh
dotnet src/Masar.Api/bin/Release/net10.0/Masar.Api.dll --check-database
dotnet src/Masar.Api/bin/Release/net10.0/Masar.Api.dll --provision-admin
```

## 4. Populate Demo only

Run offline before accepting traffic. Require exactly one user, the initial active Admin, empty universities, cities and buses, default timings and working Data Protection. Supply four distinct, high-entropy passwords meeting Identity rules. Example addresses are reserved test identities.

| Login | One-time operator input | Scenario |
| --- | --- | --- |
| owner@masar.test | `Demo__OwnerPassword` | BusOwner, assigned to both trips |
| staff@masar.test | `Demo__StaffPassword` | BusStaff, bus member and assigned operator |
| student@masar.test | `Demo__StudentPassword` | Issued outward ticket and temporary return reservation |
| second@masar.test | `Demo__SecondStudentPassword` | Cancelled return ticket and pending refund |

```sh
dotnet src/Masar.Api/bin/Release/net10.0/Masar.Api.dll --seed-demo
```

The command checks key access and uses existing services. It creates Demo University and Demo City, Central Square and Campus Gate, two directions, a 12-seat bus, two scheduled journeys and a 7.50 fare. It prints generated IDs and the hold deadline. It does not print credentials or QR tokens. A session advisory lock serializes seeds. A `DemoSeeded` audit marker makes a second successful run a no-op. The individual service transactions commit separately. On interruption after partial setup, fix the error and point to a **new** disposable database. The guard prevents reusing partially populated data. No reset or automatic deletion is provided. Repeat with a fresh database for new departure times.

## 5. Walk through the demo

1. Remove setup secrets and start the configured HTTPS host with `dotnet src/Masar.Api/bin/Release/net10.0/Masar.Api.dll`. Check `/health` and test a real authenticated read. Liveness alone proves no database access.
2. Use the [contract](API-CONTRACT.md) with an HTTP client. Sign in as the first student. Fetch the issued ticket by ID. The outbound departs around 45 minutes after seeding. The QR window is open at setup. Pay the return hold within ten minutes with a unique attempt key if desired.
3. As staff, retrieve assignments, then scan the outward ticket. Expect Valid, then AlreadyUsed. Staff should receive 403 on passengers and history. As owner, check passenger, stop and scan views.
4. As Admin, read pending refunds and complete the second student's mock refund once. Expect 409 on a duplicate. As the second student verify a Cancelled ticket, Succeeded payment and Refunded refund. Check active and reserved capacity against the trip details.
5. Verify a restart can redisplay a still-issued QR using the persisted key ring. Confirm that production configuration denies both mock operations using isolated test infrastructure. No production data or real transfer is needed.

## Deployment evidence to collect

Record the approved migration checksum and target, backup restore exercise, runtime least-privilege check, dependency audit, ingress TLS and logging review, effective client IPs and rate limits, clock synchronization, shared-key failover, smoke results and rollback owner. Keep the demo isolated from real accounts. No public deployment or frontend acceptance was performed in this review.

Operational references include [EF migration deployment](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying), [ASP.NET Core Data Protection](https://learn.microsoft.com/en-us/aspnet/core/security/data-protection/configuration/overview?view=aspnetcore-10.0) and [HTTPS](https://learn.microsoft.com/en-us/aspnet/core/security/enforcing-ssl?view=aspnetcore-10.0).
