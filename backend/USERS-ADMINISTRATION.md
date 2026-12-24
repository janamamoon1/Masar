# Backend 1 — Group 3: Users and administration

See [role and endpoint contracts](API-CONTRACT.md) and [first administrator and demo setup](DEMO.md). The demo command is separate from initial administrator provisioning. Neither command is an HTTP operation.

All paths are relative to `/api/v1`. The application remains one API with integer
IDs, existing ASP.NET Core Identity, existing JWT login, PostgreSQL and EF Core.
Group 1 catalog and Group 2 route/trip APIs and Backend 2 ticketing contracts
are unchanged.

## User API

| Access | Method | Path | Result |
| --- | --- | --- | --- |
| Public | POST | /auth/register | 201, student profile (no token) |
| Public | POST | /auth/login | Existing login with userName and password |
| Own student | GET | /students/me | Current student's profile |
| Own student | PUT | /students/me | Updated profile |
| Admin | GET | /admin/users | Paginated accounts (including inactive) |
| Admin | GET | /admin/users/{id} | Account details |
| Admin | POST | /admin/users | 201, Location, provisioned staff account |
| Admin | PUT | /admin/users/{id}/activation | Updated account |
| Admin | PUT | /admin/users/{id}/roles | Updated account |

Register with:

```json
{
  "fullName": "Example Student",
  "email": "student@example.test",
  "phoneNumber": "+970599123456",
  "password": "<choose a strong password>",
  "universityId": 1
}
```

Choose the university from `GET /catalog/universities`. Registration trims and
validates fields, validates the Identity password and checks that the university
exists and remains active through the transaction. It always assigns Student.
Unknown JSON fields (including role, roles, wallet, and userId) are rejected.
Email is the Identity username for new accounts (login uses userName); existing
usernames remain valid. Identity normalizes the username and email. Both have
database uniqueness guarantees, and duplicate normalized email is checked even
for legacy non-email usernames. Phone numbers are not unique or verified; email
verification is not part of this approved MVP. The new Identity user, role
membership and Student row are committed in one
transaction. No initial ledger entry or monetary transaction is created.
A duplicate returns 409 DuplicateAccount; invalid input, a weak Identity
password or unavailable university returns 400.

A student profile has `id` (Student ID), `userId` (Identity user ID), `fullName`,
`email`, `phoneNumber`, and `universityId`. PUT accepts **only** fullName and
phoneNumber; all other fields are rejected. There is no student ID in the path:
the owner is derived from the validated JWT and the unique Student.UserId.
Legacy profile-bearing accounts still work even if they lack the Student role;
non-students receive 403 StudentRequired. No email, university, role or wallet
changes are exposed through this endpoint. Identity clears phone confirmation
and rotates the stamp if the phone changes; log in again.

Admin provisioning accepts:

```json
{
  "email": "staff@example.test",
  "phoneNumber": "+970599123456",
  "password": "<choose a strong password>",
  "role": "BusStaff"
}
```

Role must be BusOwner or BusStaff. No public request or provisioning request
accepts Admin or Student as a provisioning role. New non-student accounts have
no Student profile or wallet. The existing Admin role is the only role allowed
to administer users. The four approved Identity role names are Admin, Student,
BusOwner and BusStaff (case-sensitive API values); missing roles are created
lazily through RoleManager inside the associated transaction.

User views contain `id`, `userName`, `email`, `phoneNumber`, `isActive`,
nullable `studentId`, `fullName`, `universityId`, and `roles`. List accepts
`search` (case-insensitive literal substring of username, email, phone or
student name), `role`, `isActive`, `page` and `pageSize`. The order is by ID.
Activation body is `{"isActive": false}` (true to reactivate).
Role replacement body is `{"roles":["BusOwner","BusStaff"]}`; it replaces the
whole role set. Admin can explicitly grant or remove Admin; unknown and duplicate
roles fail. An empty array is allowed only for accounts without a student profile;
Student can be assigned only to a user with a Student profile and cannot be
removed while the profile exists. This preserves existing record-based student
ownership and avoids inconsistent roles. Scanning requires the matching BusOwner or BusStaff role, actual bus ownership or membership
and explicit assignment to that trip. Manage assignments through the fleet APIs.
Role changes do not silently remove assignments or historical relationships.

## Security and lifecycle

- IsActive is permanent administrative enablement, separate from Identity's
  timed password lockout. Existing/new accounts default to enabled. Deactivation
  blocks login and all protected endpoints, leaves historical rows intact, and
  has no automatic financial or operational side effects. No user DELETE API.
- Activation and role changes rotate Identity SecurityStamp in the same
  transaction as the change and audit entry. JWT validation checks enablement,
  lockout, stamp and current Identity roles on each authenticated request. Tokens
  issued before an account or role change are rejected, including after
  reactivation; log in again. In-flight requests already authorized cannot
  universally be revoked. Existing 30-minute JWT lifetime remains unchanged.
- Account administration uses a PostgreSQL transaction-scoped advisory lock per
  schema and rechecks the actor's active Admin membership after acquiring it.
  Deactivation or Admin role removal cannot leave no other login-capable enabled
  Admin (checks password, username/stamp, two-factor status and current lockout).
  Concurrent self-deactivation/demotion cannot both succeed. This protects
  writers using these APIs and the bootstrap command; unrestricted SQL writers
  must enforce equivalent rules, and future lockout or credential loss still
  needs operational recovery procedures.
- Provisioning, activation, role changes and initial Admin creation generate
  AuditLog rows with actor, action, resource, subject and time. No secrets are
  returned in any new user or administrative response. Keep HTTPS and protect
  credentials, configuration and logs as documented in TICKETING.md.
- Normal Identity policy is reused. Identity manager APIs do not expose request
  cancellation parameters, but service EF/transaction operations propagate
  CancellationToken and check cancellation around Identity account creation.
- No refresh tokens, password recovery, email verification, top-ups, or new
  money operations are added. Existing public registration has no new
  application-level rate limiter; apply appropriate gateway rate limiting
  before internet exposure.

### First administrator (operator only)

Apply the reviewed migrations to the **intended** database first. Set
`BootstrapAdmin:Email`, `BootstrapAdmin:PhoneNumber`, `BootstrapAdmin:Password`
using Development User Secrets (explicitly select Development locally with no launch profile) or the environment/managed secret store
(`BootstrapAdmin__Email`, `BootstrapAdmin__PhoneNumber`, `BootstrapAdmin__Password`).
Do not put credentials in command-line arguments, files tracked by Git, or
shell history. Configure the same connection and JWT key as the intended API.
From backend:

```sh
dotnet run --no-launch-profile --project src/Masar.Api -- --provision-admin
```

The command creates an initial Identity account with Admin only and exits;
it never starts the HTTP API or migrates the database. It refuses if any
Admin membership already exists, even inactive, and never resets passwords
or reactivates existing accounts. Exit 0 on success, 1 on failure. Clear the
bootstrap secrets after provisioning. For installations that already have
an Admin, use the normal protected administration APIs.

## Administrative read API

All routes below require Admin. The only refund action is an explicit simulation. GET list endpoints return Group 2's page contract:
`{"items":[...],"pageNumber":1,"pageSize":20,"hasMore":false}`.
Pages begin at 1, default size 20, max 100. Each list is sorted newest first
(timestamp then ID descending). All except refunds support optional `from` (inclusive) and
`to` (exclusive) timestamps, with explicit UTC or offset recommended; the
service normalizes to UTC and rejects invalid ranges.

| GET list path | Additional filters | GET one |
| --- | --- | --- |
| /admin/tickets | studentId, tripId, status | /admin/tickets/{id} |
| /admin/payments | studentId, tripId, status | /admin/payments/{id} |
| /admin/ticket-scans | ticketId, tripId, staffId, result | /admin/ticket-scans/{id} |
| /admin/refunds | studentId, tripId, status | /admin/refunds/{id} |
| /admin/audit-logs | actorId, subjectUserId, resourceId, action (exact) | /admin/audit-logs/{id} |

The two admin ticket-scans routes also require BusOwner and filter to owned, explicitly
assigned trips. Owners without Admin use `GET /staff/trips/{id}/scans`. Admin dashboard
counts remain aggregate only.

List dates correspond to issuedAt, createdAt, scannedAt, createdAt and
createdAt respectively. Use existing enum strings as documented in TICKETING.md.
Missing details return 404. Ticket DTO includes IDs of student, trip, payment,
boarding/alighting route stops, fare, status and issue/use/cancellation times.
Payment DTO includes IDs, booking and ticket IDs when present, amount, status, times
and failure code. Scan DTO includes optional ticket ID, trip and staff IDs,
result and scan time. Ticket and payment views include student name, ticket number, fare or ticket price,
payment status and refund details. Refunds include the original amount, creation time,
status, processing administrator and completion time. Filter by Pending or Refunded.
Use `POST /admin/refunds/{id}/mock-refund` with no body to complete a pending refund.
See [ticketing](TICKETING.md) for the two cancellation paths. Audit DTO includes actor, resource,
optional subject, action and createdAt. No QR token/hash/protected token,
password/hash/stamp, bearer token or payment idempotency key is exposed.

`GET /admin/dashboard` returns users, activeUsers, students, activeBuses,
trips, tickets, payments, scans, refunds and auditLogs. The five
status/result arrays have entries `{"status":"...","count":0}` including
zero categories; counts are from one consistent snapshot, not a revenue
or settlement report.

`GET /admin/settings` and `PUT /admin/settings` read and replace all five minute values.
See [ticketing](TICKETING.md#timing-and-security) for defaults, validation and snapshot behavior.

## Migration and testing

`20261223181310_UserAdministration` adds Users.IsActive (default true) and
makes Identity EmailIndex on NormalizedEmail unique. It preserves integer IDs,
existing users including null emails, role membership and historical references
as-is. It rejects existing duplicate non-null normalized emails rather than
merging accounts. Review duplicates before deploying. No previous migration,
ticketing schema, balances or cancellation settings are changed. No migration
was applied to a developer database during implementation.

Run restore, build and tests from backend. Set MASAR_TEST_CONNECTION using a
**dedicated test database** when possible. Each PostgreSQL test creates and
drops its own independently named schema. The tests cover registration
(including concurrent duplicates and injected student insert failure), profile
ownership and protected fields, administrative auth and session invalidation,
last-administrator concurrency, bootstrap, and redacted paginated reads.
AdministrationQueryTests additionally check real PostgreSQL SQL translation,
model drift, strict registration DTOs, and invalid inputs without a connection.

```sh
dotnet restore Masar.sln
dotnet build Masar.sln --no-restore
dotnet test Masar.sln --no-build
```

Do not use developer database credentials for MASAR_TEST_CONNECTION.
