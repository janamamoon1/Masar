# MASAR MVP v2 integration guide

See the [complete contract](API-CONTRACT.md) for every operation and the [demo runbook](DEMO.md) for setup.

## Shared foundation and deployment

The `InitialCreate` migration creates the baseline Identity and Backend 2 schema on an empty PostgreSQL database. It replaces the two pre-merge migrations and seeds the cancellation setting without creating accounts or journeys. Use a fresh database or empty schema. An existing UUID-based database needs a separate conversion plan if its data must be retained.

PostgreSQL generates primary IDs using integer identity columns. Membership and assignment keys use their related IDs, historical wallets use the student ID, and the singleton settings row keeps ID 1. API identifiers are JSON numbers, including `ticketNumber`. Clients need to refresh stored IDs for the new database and log in again. The new JWT uses the integer user ID as a decimal string in the `sub` claim.

Use the .NET 10 SDK from global.json and a matching EF 10 tool. From backend, supply `ConnectionStrings__DefaultConnection` through the environment or use Development user secrets as described in the README. The migration role needs permission to create objects in the intended schema. Generate a reviewable script for deployment. The update command is for a configured local development database.

```sh
dotnet ef migrations script --idempotent --project src/Masar.Infrastructure --startup-project src/Masar.Api
dotnet ef database update --project src/Masar.Infrastructure --startup-project src/Masar.Api
```

The host never migrates on startup. Use a restricted runtime role with read and write access to its tables. Keep the ASP.NET Core Data Protection key ring durable, protected and shared by all instances with the same application name. Losing it prevents redisplay of previously issued QR codes. The database stores a protected token for redisplay and a unique digest for lookup. Keep request and response body logging disabled for login, tickets and scans. Serve the API over HTTPS.

## Backend 1 integration

- Use positive integers for users and transport records. When setting foreign keys directly, save the referenced records to obtain their generated IDs first. Identity uses `Users` and the standard Identity role and claim tables. Create accounts using `UserManager<IdentityUser<int>>` and roles using `RoleManager<IdentityRole<int>>`. Link each student to one account through the unique `Students.UserId`. Assign the exact role `Admin` to authorized administrators. Registration, provisioning, account lifecycle and administrative reads are documented in [USERS-ADMINISTRATION.md](USERS-ADMINISTRATION.md); route and schedule management are documented in [README.md](README.md#routes-and-trip-scheduling-backend-1--group-2).
- Each village or city can have many stops. A university stop has a matching `UniversityId`. Supply a separate Route for each direction, with unique ordered RouteStops and nonnegative arrival offsets in minutes. Outbound passengers alight at the route university. Return passengers board there. Both selections use **route stop IDs**. Publish a new route for changes to an existing itinerary so manifests and tickets stay consistent.
- Create a Scheduled trip via POST /admin/trips with UTC-normalized departure and explicit arrival, an active route, an active bus, positive fare and capacity copied from the bus at scheduling. Start with zero occupied seats. A bus update leaves all trip snapshots intact. Deactivation closes sales on associated trips. Cancel the trip explicitly to queue refunds for issued tickets. Admins transition Scheduled → InProgress with POST /admin/trips/{id}/start and InProgress → Completed with POST /admin/trips/{id}/complete. Use the cancellation operation for service cancellation.
- Accounts need an Identity password and security stamp. This MVP login does not issue tokens for accounts with two-factor authentication enabled. Supply `Jwt__SigningKey` as base64 of at least 32 cryptographically random bytes, or set `Jwt:SigningKey` in user secrets. Without a key login returns 503 and protected operations remain closed. Tokens expire in 30 minutes. Account lockout, security stamp and current roles are checked on authenticated requests.
- `MockPayment__Decline=true` simulates provider declines. Simulation runs in Development and Testing, and in Demo only with `MockPayment__Enabled=true`. All other environments reject mock charges and refund completion with HTTP 503. New attempts after a decline require a new idempotency key.

## HTTP contract

Use the base path `/api/v1`. The Development Scalar UI at `/scalar/v1` includes the bearer scheme. Send JSON with enum names as strings. Login accepts `userName` and `password` and returns `token` and `expiresAt`. Send `Authorization: Bearer <token>` for private operations. Registration, active university lookup and liveness are public.

| Access | Method and path | Behavior |
| --- | --- | --- |
| Public | POST /auth/login | Authenticate an existing account |
| Admin | GET, POST /admin/buses | List or create using ownerId, name, plateNumber, capacity and isActive |
| Admin | GET, PUT /admin/buses/{id} | Read or replace bus details, including activation |
| Admin | GET, POST /admin/buses/{id}/members | List member IDs or add a userId |
| Admin | DELETE /admin/buses/{id}/members/{userId} | Remove after active assignments are cleared |
| Admin | GET, PUT /admin/trips/{id}/staff | Read IDs or replace with a userIds array, empty to clear |
| Admin | POST /admin/trips/{id}/cancel | Supply a reason of up to 500 characters |
| Student | POST /bookings | Hold a seat and its fare until expiresAt |
| Student | POST /bookings/{id}/pay | Simulate payment or replay the result |
| Student | GET /tickets, GET /tickets/{id} | List without tokens or read one ticket |
| Student | GET /tickets/{id}/qr | Render an issued ticket as a PNG |
| Student | POST /tickets/{id}/cancel | Cancel an unused ticket and queue a refund |
| Student | GET /payments, GET /payments/{id} | Read own payment attempts and refund status |
| Admin | GET /admin/refunds, GET /admin/refunds/{id} | Inspect refunds by status, tripId and studentId |
| Admin | POST /admin/refunds/{id}/mock-refund | Complete a pending refund with no request body |
| Signed in | GET /staff/trips | List own assignments |
| Assigned owner | GET /staff/trips/{id}/manifest | Ordered stops, arrival times, passenger counts and shouldStop |
| Assigned owner | GET /staff/trips/{id}/passengers | Paged active passengers with ticket number, name, stop IDs and ticket status |
| Assigned owner | GET /staff/trips/{id}/scans | Paged validation history for this trip |
| Admin | GET, PUT /admin/settings | Read or replace the five timing defaults |
| Assigned owner or staff | POST /staff/trips/{id}/scan | Supply qrToken, receive result |

Scanning requires an explicit trip assignment and either the BusOwner role with current ownership or the BusStaff role with current membership. An Admin role by itself grants no operator privileges. Only the assigned owner may read manifests, passenger lists and scan history. The existing admin ticket-scans routes additionally require BusOwner and scope results to owned, assigned trips. The new lists take `page` and `pageSize` (defaults 1 and 20, maximum size 100). Wrong-trip attempts never expose another trip’s ticket ID.

Send only `qrToken` from the QR payload in the JSON body. Extra fields, including timestamps, are rejected. The QR encodes 32 random bytes in base64url. Timing is checked on the server after acquiring the trip lock.

Example response for an assigned staff member

```json
{
  "result": "Valid",
  "ticket": {
    "ticketNumber": 11,
    "studentFullName": "Alice Saleh",
    "routeName": "Campus Express",
    "travelDirection": "Outbound",
    "departureAt": "2026-12-20T07:00:00+00:00",
    "boardingStop": "Village Square",
    "alightingStop": "University Gate",
    "busName": "Bus One",
    "busPlateNumber": "ABC",
    "ticketStatus": "Used"
  }
}
```

The ticket number is the generated ticket ID. Only Valid permits boarding. Only Valid and AlreadyUsed include ticket details.

| Result | Meaning |
| --- | --- |
| Valid | Eligible ticket consumed atomically |
| AlreadyUsed | Ticket has already been consumed |
| Invalid | Unknown or malformed token, early attempt, ineligible trip or invalid payment |
| Expired | Unused eligible ticket at or past the QR closing time |
| Cancelled | Matching ticket or trip cancelled |
| WrongTrip | Token belongs to a different trip |
| UnauthorizedOperator | HTTP 403 with a null ticket, checked before token lookup |

Missing credentials return 401. Authorized scan outcomes return 200 and are recorded atomically. A denied scan of an existing trip is recorded with the caller's user ID and no ticket ID, so the assigned owner can see the attempt. A denied scan of a missing trip is not recorded. Wrong-trip, cancelled and used checks precede the time check. No scheduled expiry job or expired ticket state is needed.

## Timing and security

`GET /admin/settings` returns the current defaults. Send all five integer minute values to `PUT /admin/settings`. The update and its audit entry commit together.

```json
{"holdMinutes":10,"salesLeadMinutes":30,"cancellationLeadMinutes":120,"qrOpeningMinutes":60,"qrClosingMinutes":30}
```

Hold duration must be positive. Other values must be nonnegative and the two QR values cannot both be zero. Sales and cancellation leads are measured before scheduled departure. By default a 10:00 trip accepts scans from 09:00 inclusive to 10:30 exclusive. QR durations and the cancellation cutoff are captured at ticket issue. Existing holds retain their expiry and sales cutoff. New discovery and reservations use the updated defaults. Changing settings does not change historical amounts, payments, refunds or scan results.

- Per-instance rolling limits return 429 without queuing. Allow 60 scans per minute per operator across trips, 10 login requests and 5 registrations per minute per client IP. Anonymous scans use IP. Preserve Identity lockout. Configure trusted proxy forwarding and a shared gateway limit for multiple replicas.
- Never record request or response bodies, authorization headers, or QR values in application, proxy or tracing logs. Keep EF sensitive logging disabled. Use HTTPS.
- Existing installations retain the ASP.NET Core default key location and discriminator unless explicitly configured. For persistent storage set `DataProtection__KeyDirectory` to an existing absolute private directory. Set `DataProtection__ApplicationName` to the same stable value across replicas. Keep the original discriminator and migrate the original keys before switching an existing installation. Back up and retain old decryption keys.
- Configure `DataProtection__CertificateThumbprint` for a shared ring and provision the certificate and private key for every service identity. Alternatively set `DataProtection__CertificatePath` to an absolute PEM file with an encrypted private key and supply `DataProtection__CertificatePassword` separately. A custom directory without a certificate uses current-user DPAPI on Windows and is rejected elsewhere. Verify that a previously issued QR can be redisplayed after a restart and from each replica before release.

## Booking and payment

The previous one-step purchase, wallet and admin ledger routes are retired. Send the following to `POST /bookings` with route stop IDs from discovery.

```json
{
  "tripId": 1,
  "boardingRouteStopId": 21,
  "alightingRouteStopId": 22
}
```

The response includes the integer booking ID, itinerary, fare, createdAt and expiresAt. Repeating the same selection during a hold returns that hold without extending it. A student can hold one seat per trip. By default, holds expire at the earlier of ten minutes and the sales deadline, exactly 30 minutes before departure. At the deadline both reservation and payment close. Discovery subtracts reservedSeats and occupiedSeats from capacity. A hold stops counting at expiresAt without a scheduled job. Trip cancellation or early start releases outstanding holds.

Send only an attempt key to `POST /bookings/{id}/pay`.

```json
{ "idempotencyKey": "4d6eeba1-c202-4580-a9e6-477ee0c22826" }
```

Unknown fields are rejected. Do not send card data, amounts or payment methods. The mock uses the stored booking fare. A decline records a failed attempt and leaves the hold available until expiry. Retry a decline with a new key. Repeating a key for the same booking replays the original failure or the current ticket, including any later cancellation or use. A key belongs to one student and one attempt. Reuse on another booking conflicts. Only a successful payment issues a ticket. No endpoint moves money.

Invalid input returns 400, missing credentials 401, mock decline 402, denied access 403, missing or another student's resource 404, and conflicting state or key reuse 409. Business errors use Problem Details with a stable title.

## Cancellation and verification

By default, students may cancel an issued ticket on a scheduled trip up to and including exactly two hours before departure. The legacy purchase-relative setting is retained for history and ignored. An admin can cancel a scheduled trip before departure, including inside the student cutoff. Each eligible cancellation releases the seat, marks the ticket Cancelled and creates a Pending refund for the full original payment in the same transaction. Already-used tickets retain their history pending a refund policy decision.

Filter the queue with `GET /admin/refunds?status=Pending` or `?status=Refunded`. A successful admin mock refund stores the administrator ID and UTC timestamp, records an audit entry and changes only the refund status. The payment stays Succeeded and the ticket stays Cancelled. A repeated completion returns 409.

A paid, unused ticket can be consumed once on its assigned Scheduled or InProgress trip. Cancelled or Completed trips are closed to verification. The trip must also be inside the ticket’s QR window. Departure and stop offsets still determine manifest arrival estimates. Login token expiry is independent of QR verification.

## Transaction and test notes

Apply `20261224214758_ConfigurableTicketWindows` after BookingAndMockRefunds. It assigns the MVP defaults to pre-existing bookings and tickets and replaces the fixed ten-minute booking constraint. Existing operators must have the correct Identity roles as well as assignments. A downgrade would restore the old cap and could fail after longer bookings have been created. Use a forward fix for changes after rollout.

`20261224213249_BookingAndMockRefunds` adds Bookings, Refunds and nullable Payments.BookingId. Historical payments retain their existing methods, status and timestamps. Historical wallet and transaction tables remain intact. The new queue contains only refunds created under this workflow. Apply the forward migration before switching all API writers together.

Booking, payment, scheduling, cancellation and scans serialize on the trip row. Reservation and payment then lock the student row. Payment checks expiry after waiting and again after the mock returns. A paid booking ceases to count as reserved in the same commit that increments occupied seats. Refund completion locks its refund row. Unique indexes protect student attempt keys, successful payments per booking, tickets per payment, active tickets per student and trip, refunds per payment and valid scans. All simulation is local.

Set `MASAR_TEST_CONNECTION` through your local secret mechanism to an isolated PostgreSQL database whose test role can create schemas. Run `dotnet test Masar.sln`. Each database test uses a fresh generated schema and drops that schema on disposal. Tests apply the migration, check for model drift and use real PostgreSQL locks. HTTP tests create temporary Identity accounts and signing material at runtime.
