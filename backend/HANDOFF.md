# MASAR • Final backend engineering handoff

**25 December 2026** · `feature/backend-core-services` · base `2d575ae` plus uncommitted work

[Management summary](COMPLETION.md) · [Frontend contract](API-CONTRACT.md) · [Demo and deployment](DEMO.md) · [Arabic guide](BACKEND2-GUIDE-AR.md) · [User administration](USERS-ADMINISTRATION.md) · [Ticketing](TICKETING.md)

## Scope and decision history

MASAR now serves scheduled university buses. The original taxi-sharing concept is historical. The ticketing foundation introduced trips, payments, wallet history and QR operations. The integer rebaseline at `d47a5f2` superseded the GUID schema. Backend 1 added catalog administration, routes and schedules, student accounts, staff provisioning and administrative reporting. Backend 2 supplied fleet, ticket and boarding workflows. The two alignment groups separated booking from payment, removed live wallet operations, added pending administrative refunds and introduced explicit trip permissions and five timing settings.

This review retains the single deployable API and the two pending alignment migrations. It covers the checked-out files, including untracked files. A checkout of HEAD alone lacks the combined implementation. No migration was authored or edited during the audit.

## Architecture and important files

Paths are relative to `backend`. Application services use the scoped context directly. There is no background worker, external payment processor or automatic migration on startup.

| Area | Files | Responsibility and review |
| --- | --- | --- |
| Domain | `src/Masar.Domain/Transport.cs`, `Ticketing.cs` | Integer entities, scan precedence, ticket transitions and refund completion. No EF or HTTP dependency |
| Application | `src/Masar.Application/{Users,Catalog,Fleet,Scheduling,Ticketing,Operations,Administration}.cs` | Request and view records, role names, validation, ticket policy, rule errors and token/payment interfaces |
| Persistence | `src/Masar.Infrastructure/Persistence/{AppDbContext,ModelConfiguration,Operations,SchedulingQueries}.cs` | Integer Identity, relational constraints, locks, available routes, holds and paging |
| Services | `CatalogService.cs`, `RouteService.cs`, `TripSchedulingService.cs`, `FleetService.cs` | Active parent validation, stop replacement, scheduling, seat projections, lifecycle, memberships and assignments |
| Financial lifecycle | `TicketService.cs`, `TicketService.Cancellation.cs`, `MockPaymentProvider.cs` | Reserve, pay or replay, own records, cancel ticket or trip and queue refunds |
| Operations | `TripOperations.cs`, `AdministrationService.cs`, `UserService.cs` | Scans, owner views, dashboard, refund lock, settings, account transactions and initial Admin |
| Composition | `src/Masar.Api/Program.cs`, `ApiConfiguration.cs`, `src/Masar.Infrastructure/DependencyInjection.cs` | Controllers, JSON, middleware, DI, startup commands, rule-to-status mapping and environment gating |
| Security | `Authentication.cs`, `TicketTokens.cs`, `SecurityControls.cs` in Api | Live Identity validation, token protection, limits and log filters |
| HTTP and demo | `src/Masar.Api/Controllers/`, `DemoSeed.cs` | Thin HTTP adapters, protected PNG rendering and the explicit seed command |
| Evidence | `tests/Masar.UnitTests/TicketPolicyTests.cs` and `tests/Masar.IntegrationTests/` | Policy tests, host tests, SQL translation, isolated PostgreSQL fixtures, migration and race regressions |

Domain has no project dependency. Application references Domain. Infrastructure references both. Api references Application and Infrastructure. The test projects reference the appropriate inner layers or host. EF, Identity managers and services are scoped. The clock, token facilities, simulation gate and stateless mock provider are singletons. Controllers bind DTOs and forward request cancellation. Login directly coordinates Identity and an active-user query. Buses currently serialize the simple Bus entity. Review its public fields before expanding that entity.

Most reads use projections or no tracking. Paging takes one extra row to avoid a count query. Dashboard and stop manifests use repeatable-read snapshots. Repeated account checks protect against stamp/role races. Rechecking operator assignment after locking prevents stale grants. No broad refactor was justified. Remaining performance work includes measuring the correlated available-route and seat-count projections, repeated student lookups in administrative user queries, dashboard round trips and unpaged student ticket/payment history under realistic load. Identity manager calls do not all expose cancellation tokens.

## Database and migration history

The model uses PostgreSQL integer identity-by-default primary IDs for generated entities and integer foreign keys. Identity retains framework-specific natural/composite login and token keys. Business foreign keys restrict deletion. Decimal amounts use numeric(18,2), instants use timestamp with time zone and business enums persist as text. The host uses generated IDs and UTC times, normalizing scheduling and payment timestamps to PostgreSQL microseconds where applicable.

| Migration in order | Forward effect and preflight |
| --- | --- |
| `20261222164117_InitialCreate` | Integer baseline, Identity, transport, ticketing, audit, historical ledger and singleton settings. Starts with no operational accounts |
| `20261223143104_TransportationCatalog` | Activation, coordinates, stored normalization and unique catalog names. Check duplicates after whitespace and case normalization, including stops with null university |
| `20261223161847_RouteTripScheduling` | Route activation, direction and arrival checks, nullable legacy arrival, distinct route stops and bus/route time indexes. Inspect duplicate stops, invalid directions and unknown active end times |
| `20261223181310_UserAdministration` | Users.IsActive and unique normalized email. Resolve duplicate non-null values through reviewed remediation |
| `20261224213249_BookingAndMockRefunds` | Bookings, Refunds and nullable Payments.BookingId. Preserves prior methods, ledger, tickets and payment status. Does not manufacture bookings or refunds |
| `20261224214758_ConfigurableTicketWindows` | Five defaults, sales lead on bookings and cancellation/QR terms on tickets. Older rows receive MVP defaults. Removes the fixed ten-minute cap |

**GUID limitation.** The integer rebaseline is not an in-place GUID conversion. Never fake the migration history or point these scripts at a GUID database. Retain the original database and key ring. If migration becomes necessary, separately approve a mapping and reconciliation plan covering Identity claims/roles, every FK, balances, transactions, timestamps, ticket secrets, scans and audit actors. Compare counts, amounts and referential integrity on a copy before any authorized cutover. Replace client GUIDs and reauthenticate.

### Relationship and constraint map

- Users have unique normalized usernames and non-null normalized emails. Each student links one unique UserId to one university. Bus.OwnerId references Users. BusMembers and TripStaff use composite (bus or trip, user) keys. A member can exist without assignment and a relationship alone grants no access.
- Stops require a city and can reference a university. Both coordinates must be present and valid or both null. Routes reference a university. RouteStops have a generated ID plus unique route/order and route/stop pairs. Offsets and order are nonnegative. At least two stops, nondecreasing offsets and the correct university terminal are service rules. Routes in use cannot have their itinerary replaced.
- Trip references one bus and route. Fare and capacity must be positive, occupied seats must be in range, and known arrival must be after departure. Bus plate is unique and normalized. Half-open scheduling allows back-to-back journeys. Unknown active legacy arrival blocks conflicting candidates until a verified arrival is supplied. Start and completion are explicit Admin actions.
- Booking links student, trip and two different route stops. Expiry follows creation. Paid and released are mutually exclusive. A partial (trip, expiry) index supports live holds. One reservation can have multiple failed attempts and at most one successful payment. (StudentId, IdempotencyKey) is unique. Payments may have null BookingId for history.
- Payment has at most one ticket and one refund. Ticket has unique TokenHash and a partial unique (TripId, StudentId) for non-cancelled tickets. Status checks enforce use/cancellation timestamps. TicketScans allow a null ticket for unmatched attempts and at most one Valid per ticket. Refund checks enforce positive amount and coherent processor/timestamps. Cross-table fare, student, itinerary and lifecycle consistency depend on service checks.
- Historical Wallet uses StudentId as its key. WalletTransactions retain purchase/refund records with unique (PaymentId, Kind). Legacy InternalWallet and Refunded values remain readable. No live registration, charge, cancellation, dashboard or refund flow creates wallet entries. Audit subjects may be null. SystemSettings has fixed ID 1. The legacy cancellation window remains stored and is ignored by the current policy.

## Business rules and concurrency

| Operation | Decision point and invariants |
| --- | --- |
| Discover and reserve | A scheduled trip requires an active bus and eligible route. Default sales close at departure minus 30 minutes, exclusive. A hold ends at the earlier of creation plus 10 minutes or sales close. No polling job is required |
| Recover and pay | An identical live hold retains its deadline and sales lead across settings changes. A success converts one hold to one occupied seat atomically. A decline leaves the hold until expiry. Expiry during the mock call records a failed attempt. Same-key retries recover the stored failure or current ticket |
| Student cancellation | Owner of an unused Issued ticket on a Scheduled trip may cancel up to and including departure minus 120 minutes. Release one seat and queue one full Pending refund in the transaction |
| Administrative cancellation | Scheduled before departure only. Release live holds, cancel Issued tickets and queue one Pending refund per eligible payment. A repeat is a no-op. Used tickets and occupied historical seats remain. Used-ticket refund eligibility is unresolved |
| Start, complete, scan | Start releases unpaid holds. Completion retains paid history. A scan consumes an eligible ticket once without changing occupancy. The server checks the issued ticket's window from departure minus 60 minutes inclusive to plus 30 minutes exclusive. No persisted Expired ticket state |
| Mock refund | Admin completes Pending once. Processor, time and audit persist. Payment stays Succeeded and ticket stays Cancelled. No seat or wallet adjustment |
| Settings | Admin updates all five values under a row lock with an audit. Sales terms snapshot at hold creation. Cancellation and QR terms snapshot at issuance. Pre-existing transactions retain their values |

`availableSeats = capacity − occupiedSeats − liveUnpaidHolds`. A live hold has neither payment nor release and expires strictly after server time. Availability is a count, even for closed trips. Always honor `isBookable`. Scans first check the assigned operator, then ticket identity, wrong trip, cancellation, prior use, operational/payment validity and window. Early scans are Invalid. At closing an eligible unused ticket is Expired. A cancelled trip can yield Cancelled for a retained Used ticket.

### Lock and failure review

- Scheduling locks route, then sorted cities, universities, stops, sorted old/new buses, then trip. Fleet and lifecycle writers take bus then trip when both are needed. Route deactivation locks scheduled trips in ID order. Overlap prevention depends on the service bus lock. Direct SQL bypasses that discipline.
- Reservation and payment take trip then student. Ticket cancellation, trip cancellation and scan share the trip lock. A delayed mock payment was raced with administrative cancellation. When payment commits first the cancellation finds and refunds it. When cancellation closes the hold first, payment is rejected. No external payment is performed under this lock.
- Refund completion locks the refund row. Settings changes lock row 1. Administrative account mutations take a schema-scoped advisory lock, recheck the actor, lock and reload the target, then protect the last login-capable administrator. Lazy role creation uses a separate advisory lock. Profile updates take student then user. No reverse dependency was identified in the reviewed flows.
- Failed writes roll back through transaction disposal. Tests inject student, refund and audit write failures. A deliberate decline or expiry during charging commits a failed payment before reporting the error. PostgreSQL constraints backstop competing writes. There is no general deadlock retry layer. Results cover the specified races, not all possible interleavings or deployment loads. Monitor SQLSTATE 40P01, lock waits and transaction duration.

## Security and operational boundaries

- JWT validation enforces HS256, issuer Masar.Api, audience Masar.Client, signed lifetime and zero skew. The subject is an integer string. The server rechecks the current account, lockout, active flag, security stamp and current roles. Two-factor accounts cannot use the MVP login. Public registration fixes the role to Student and rejects extra privileged fields. Student access is profile-based, including legacy linked users.
- Explicit trip assignment plus current BusOwner ownership or BusStaff membership is required for scan access. The owner alone sees the complete trip manifest, passenger list and scan history. The administrative scan routes additionally require Admin. Admin operational ticket and payment views expose selected student data for administration. Dashboard scans are aggregate counts.
- QR uses 32 random bytes encoded in base64url. A unique SHA-256 digest supports lookup. Data Protection purpose `Masar.TicketQr.v1` protects redisplay. Lists and administrative records omit the token. Wrong-trip history redacts the unrelated ticket ID. Scan, login and registration limits are per process. No-store headers, filtered logs and explicit DTOs reduce exposure. Validate gateway logs separately.
- MockPaymentProvider and refund processing share a server-side simulation gate. Production and ordinary Staging refuse both. A deployment mislabelled Development, Testing or opted-in Demo would enable simulation. Keep environment selection and credentials under separate operational control. No real payment integration exists.
- HTTPS, CORS, trusted proxies, secret delivery, certificate rotation and cross-replica persistence require deployment configuration. The [runbook](DEMO.md) covers this boundary. Host tests verified key reuse locally, including the encrypted PEM option. Network and production controls remain unverified.

## Audit changes and verification

The reported starting point was 68 passing tests. The current inventory adds eight integration cases and retains the original unit count. All counts below are unique cases.

| Check | Outcome | Evidence or limit |
| --- | --- | --- |
| Restore | Passed with warnings | SDK 10.0.401, cached packages. Four projects reported NU1900 |
| Debug and Release | Passed | Each solution build had zero errors and four NU1900 warnings |
| Unit tests | 5 passed | Policy boundaries, direction, settings and bus validation |
| Integration | 71 passed | 53 live PostgreSQL cases including 52 TransportTests and one full history upgrade. 18 host, configuration, security or SQL translation cases |
| Combined | **76 passed, 0 outstanding failures, 0 skipped** | Final assembly discovery exactly matched the union of passing case names |
| Standard test transport | Blocked | VSTest timed out connecting to its testhost processes. No standard-run success claimed |
| Database | Passed | PostgreSQL 19.0, authenticated local socket only, isolated cluster and disposable databases/schemas. No developer connection |
| Migration compatibility | Passed on fixtures | Empty database to six migrations. Separate database seeded at InitialCreate then upgraded by idempotent script twice. Verified historical 7.50 wallet payment, 12.50 ledger balance, Used ticket, Valid scan and null BookingId. Migration test also checks nullable arrival, ticket terms and no invented refunds |
| EF Core model | Passed | No pending changes. EF tools 10.0.10 emitted a version notice against runtime 10.0.16 |
| HTTP contract | Passed for inventory | 82 operations across 62 paths, matching the generated Development document. Examples use synthetic data. No claim of live success for every parameter combination |
| Demo | Passed locally | Separate first Admin, seed and repeat no-op. Three bookings, one Issued and one Cancelled ticket, one Pending refund, no wallet rows. Production refused seed with flag enabled. A second process decrypted the seeded QR and matched the digest |
| Git | Passed | Whitespace check, unstaged history reviewed. No commit, merge, push or deployment |
| NuGet vulnerability audit | Blocked | Service index on api.nuget.org:443 unavailable. No conclusion about vulnerabilities |
| Unverified | Open | External ingress, cross-host key recovery, distributed limits, production infrastructure, real browser integration, load and operational recovery |

### How the tests ran

The Windows sandbox denied loopback TCP client access. PostgreSQL ran on a local filesystem socket, with random credentials, separate databases and test schemas. The temporary server used disposable settings, so these are transaction tests, not crash-durability benchmarks. An external temporary .NET harness used the existing xUnit 2.9.3 framework discoverer and executor in process, including WebApplicationFactory and xUnit lifecycle hooks. It did not emulate assertions or replace PostgreSQL.

The first harness reached its six-minute timeout after 59 passes. Shutdown interrupted an in-flight database read. The remaining 16 database cases, including the interrupted work, passed in three filtered batches of 6, 5 and 5. The final security and host subset ran 12 cases including the new key-ring test and updated OpenAPI assertions. The final count excludes repeated passes. This was a combined verification over the audit with targeted reruns after metadata and key configuration changes. There was no single uninterrupted run of the final tree.

The initial demo stopped on a sandbox Windows DPAPI failure. The command now checks QR key access before writing scenario data. A new database and encrypted PEM key ring passed the seed and restart checks. An intermediate contract test expected an explicit string type. The actual OpenAPI 3.1 document describes string enums through the enum members. The test now checks those members. The script and host tests probe the initially absent EF history table on empty schemas. Expected constraint failures were exercised by rollback and duplicate tests. No PostgreSQL deadlock was logged.

Normal verification from `backend`, with `MASAR_TEST_CONNECTION` pointing only to an isolated scratch database with schema creation privileges, follows. With no test connection the PostgreSQL cases are skipped.

```sh
dotnet restore Masar.sln
dotnet build Masar.sln --no-restore -c Debug
dotnet build Masar.sln --no-restore -c Release
dotnet test Masar.sln --no-build -c Debug
dotnet ef migrations has-pending-model-changes --no-build --project src/Masar.Infrastructure --startup-project src/Masar.Api
dotnet list Masar.sln package --vulnerable --include-transitive --no-restore
git diff --check
```

### Acceptance matrix

| Requirement | Classification | Evidence or disposition |
| --- | --- | --- |
| Integer entity IDs, relational guards and compatible migration history | Implemented and verified | Schema review, empty and populated upgrades, identity-generated records and no model drift |
| Registration, self-service profiles, account activation, role changes and initial Admin | Implemented and verified | User and HTTP tests, including concurrent registration, last-admin protection and transaction failure |
| Active catalog, ordered routes, outbound/return, discovery, fleet and assignment | Implemented and verified | Catalog, scheduling and authorization tests |
| Trip conflicts, snapshots and lifecycle | Implemented and verified | Concurrent scheduling, purchase versus edit, start and completion cases |
| Ten-minute reservation and 30-minute sales cutoff | Implemented and verified | Expiry boundary, replacement, late payment and last-seat races |
| Configurable settings with historical terms | Implemented and verified | Five fields, changed defaults, hold recovery and pre-change QR tests |
| Mock payment and replay | Implemented and verified | Decline, duplicate keys, distinct keys and rollback paths |
| Eligible cancellation through 120 minutes and administrative trip cancellation | Implemented and verified | Boundary, duplicate cancellation, overlapping scan, payment and hold release |
| Pending refund and Admin-only simulated completion | Implemented and verified | Atomic queue, concurrent completion, failure injection, payment history and locked production |
| QR −60/+30, seven outcomes, atomic use and redisplay | Implemented and verified | Server clock, role race, single valid scan and local encrypted restart |
| Resource isolation, owner manifests, history and current Identity roles | Implemented and verified | Cross-account tests, staff denial, owner filtering and stamp invalidation |
| Wallet exclusion and historical preservation | Implemented and verified | Registration, API surface, rejected method, dashboard and legacy data checks |
| Dashboard, audit reads and filtered operational pages | Implemented and verified | Administrative tests and projection review |
| Login, registration and scan limits, sensitive log checks | Implemented and verified | Per-instance 10/5/60 policies, secret and QR response tests |
| Dedicated simulation environment and repeatable sample | Implemented and verified | Opt-in Demo, production/staging denial, guarded CLI, restart and replay |
| Real deployment key persistence and log redaction across replicas | Implemented but not verified | Application mechanisms exist. Validate platform configuration and certificate rotation |
| Dependency security review | Blocked | Recheck with connected NuGet audit |
| Used-ticket refund entitlement | Pending business decision | Keep Used history, no automatic refund or release |
| App-level cross-origin policy and HTTPS enforcement | Missing | No explicit middleware. Confirm HTTPS-only ingress and same-origin hosting or approve an exact-origin policy before exposing the API |
| Real payments, active wallet, taxi matching and GUID conversion | Outside MVP scope | No live integration or conversion |
| End-to-end frontend acceptance, production sign-off and deployment | Outside MVP scope | Separate validation and authorization are required |

## Frontend and release checklist

1. Import the [contract](API-CONTRACT.md). Confirm the environment, same-origin routing and authentication flow. Plan navigation without assuming a role list in login or JWT. Remove wallet and one-step purchase calls. Use integer IDs, string statuses, UTC instants and the local travel day.
2. Keep the booking ID, expiry and per-attempt key. Refresh availability on a conflict. Show cancellation separately from refund completion. Handle duplicate scans, 403, 409, 429, 503 and non-JSON error bodies. Fetch QR images with authentication and never log the payload.
3. Walk the [demo scenarios](DEMO.md) with separate student, staff, owner and administrator sessions. Exercise stale role changes and rerun tests from normal CI with a clean database. Check real camera scanning, actual browser transport, retry and expiry UX.
4. Resolve the used-ticket policy with the product owner. Run the connected vulnerability check, review dependencies, test backup/restore and key rotation, and rehearse migrations on a sanitized representative copy. Align EF tooling versions when available.
5. Verify deployment isolation, HTTPS, proxy trust, centralized throttling if scaled, secret rotation, log redaction and service monitoring. Measure query latency and locking under realistic traffic. Only after those checks should the team consider deployment approval.

## Working tree and file ownership

The branch had 51 pre-existing changed paths, with no upstream configured. No remote freshness check was made. Preserve all prior alignment work, including the original wallet removals and the untracked migrations with designers. Nothing was staged by this review.

| Group 3 changes | Responsibility |
| --- | --- |
| Root README and backend README, TICKETING, USERS-ADMINISTRATION and BACKEND2-GUIDE-AR | Mark the original concept historical, update setup, timing and simulation guidance |
| HANDOFF.md, API-CONTRACT.md, DEMO.md, COMPLETION.md | Engineering and management transfer, client contract and runbook |
| Api Program, SecurityControls and new DemoSeed | Demo opt-in and seed, encrypted PEM option and consistent string-enum documentation |
| Auth, Buses, Cities, Routes, Stops, Trips, Universities and Users controllers | Correct generated 201/204 metadata and reject invalid login text |
| Application Fleet, Infrastructure AdministrationService, UserService, TicketService.Cancellation | Reject embedded NULs before PostgreSQL text writes or filters |
| Infrastructure TicketService and RouteService | Recover holds after tightened policy and prevent replacement of expired booking stops after trip reassignment |
| Integration SecurityControlTests, MigrationChainTests and TransportTests.Handoff | Eight regression cases, including the complete integer upgrade and delayed payment versus cancellation |

The full working tree relative to HEAD follows. **M** means modified, **D** previously deleted and **?** untracked. This inventory includes prior work and is not a list of files authored solely during Group 3.

| Git | Repository path |
| --- | --- |
| M | `README.md` |
| M | `backend/BACKEND2-GUIDE-AR.md` |
| M | `backend/GLOSSARY.md` |
| M | `backend/README.md` |
| M | `backend/TICKETING.md` |
| M | `backend/USERS-ADMINISTRATION.md` |
| M | `backend/src/Masar.Api/ApiConfiguration.cs` |
| M | `backend/src/Masar.Api/Controllers/AdministrationController.cs` |
| M | `backend/src/Masar.Api/Controllers/AuthController.cs` |
| M | `backend/src/Masar.Api/Controllers/BusesController.cs` |
| M | `backend/src/Masar.Api/Controllers/CitiesController.cs` |
| M | `backend/src/Masar.Api/Controllers/RoutesController.cs` |
| M | `backend/src/Masar.Api/Controllers/StaffController.cs` |
| M | `backend/src/Masar.Api/Controllers/StopsController.cs` |
| M | `backend/src/Masar.Api/Controllers/TicketsController.cs` |
| M | `backend/src/Masar.Api/Controllers/TripsController.cs` |
| M | `backend/src/Masar.Api/Controllers/UniversitiesController.cs` |
| M | `backend/src/Masar.Api/Controllers/UsersController.cs` |
| D | `backend/src/Masar.Api/Controllers/WalletController.cs` |
| M | `backend/src/Masar.Api/Program.cs` |
| M | `backend/src/Masar.Application/Administration.cs` |
| M | `backend/src/Masar.Application/Fleet.cs` |
| M | `backend/src/Masar.Application/Operations.cs` |
| M | `backend/src/Masar.Application/Scheduling.cs` |
| M | `backend/src/Masar.Application/Ticketing.cs` |
| D | `backend/src/Masar.Application/WalletView.cs` |
| M | `backend/src/Masar.Domain/Ticketing.cs` |
| M | `backend/src/Masar.Infrastructure/AdministrationService.cs` |
| M | `backend/src/Masar.Infrastructure/DependencyInjection.cs` |
| M | `backend/src/Masar.Infrastructure/FleetService.cs` |
| M | `backend/src/Masar.Infrastructure/MockPaymentProvider.cs` |
| M | `backend/src/Masar.Infrastructure/Persistence/AppDbContext.cs` |
| M | `backend/src/Masar.Infrastructure/Persistence/Migrations/AppDbContextModelSnapshot.cs` |
| M | `backend/src/Masar.Infrastructure/Persistence/ModelConfiguration.cs` |
| M | `backend/src/Masar.Infrastructure/Persistence/Operations.cs` |
| M | `backend/src/Masar.Infrastructure/RouteService.cs` |
| M | `backend/src/Masar.Infrastructure/TicketService.Cancellation.cs` |
| M | `backend/src/Masar.Infrastructure/TicketService.cs` |
| M | `backend/src/Masar.Infrastructure/TripOperations.cs` |
| M | `backend/src/Masar.Infrastructure/TripSchedulingService.cs` |
| M | `backend/src/Masar.Infrastructure/UserService.cs` |
| D | `backend/src/Masar.Infrastructure/WalletService.cs` |
| M | `backend/tests/Masar.IntegrationTests/AdministrationQueryTests.cs` |
| M | `backend/tests/Masar.IntegrationTests/ApiAccessTests.cs` |
| M | `backend/tests/Masar.IntegrationTests/DatabaseConfigurationTests.cs` |
| M | `backend/tests/Masar.IntegrationTests/TransportTests.Catalog.cs` |
| M | `backend/tests/Masar.IntegrationTests/TransportTests.Http.cs` |
| M | `backend/tests/Masar.IntegrationTests/TransportTests.Scheduling.cs` |
| M | `backend/tests/Masar.IntegrationTests/TransportTests.Users.cs` |
| M | `backend/tests/Masar.IntegrationTests/TransportTests.cs` |
| M | `backend/tests/Masar.UnitTests/TicketPolicyTests.cs` |
| ? | `backend/API-CONTRACT.md` |
| ? | `backend/COMPLETION.md` |
| ? | `backend/DEMO.md` |
| ? | `backend/HANDOFF.md` |
| ? | `backend/src/Masar.Api/Controllers/BookingsController.cs` |
| ? | `backend/src/Masar.Api/DemoSeed.cs` |
| ? | `backend/src/Masar.Api/SecurityControls.cs` |
| ? | `backend/src/Masar.Infrastructure/Persistence/Migrations/20261224213249_BookingAndMockRefunds.Designer.cs` |
| ? | `backend/src/Masar.Infrastructure/Persistence/Migrations/20261224213249_BookingAndMockRefunds.cs` |
| ? | `backend/src/Masar.Infrastructure/Persistence/Migrations/20261224214758_ConfigurableTicketWindows.Designer.cs` |
| ? | `backend/src/Masar.Infrastructure/Persistence/Migrations/20261224214758_ConfigurableTicketWindows.cs` |
| ? | `backend/tests/Masar.IntegrationTests/MigrationChainTests.cs` |
| ? | `backend/tests/Masar.IntegrationTests/SecurityControlTests.cs` |
| ? | `backend/tests/Masar.IntegrationTests/TransportTests.Bookings.cs` |
| ? | `backend/tests/Masar.IntegrationTests/TransportTests.Handoff.cs` |
| ? | `backend/tests/Masar.IntegrationTests/TransportTests.Qr.cs` |
