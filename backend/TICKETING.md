# MASAR MVP v2 integration guide

## Shared foundation and deployment

The `InitialCreate` migration creates the final shared Identity and Backend 2 schema on an empty PostgreSQL database. It replaces the two pre-merge migrations and seeds the cancellation setting without creating accounts or journeys. Use a fresh database or empty schema. An existing UUID-based database needs a separate conversion plan if its data must be retained.

PostgreSQL generates primary IDs using integer identity columns. Membership and assignment keys use their related IDs, wallets use the student ID, and the singleton settings row keeps ID 1. API identifiers are JSON numbers, including `ticketNumber`. Clients need to refresh stored IDs for the new database and log in again. The new JWT uses the integer user ID as a decimal string in the `sub` claim.

Use the .NET 10 SDK from global.json and a matching EF 10 tool. From backend, supply `ConnectionStrings__DefaultConnection` through the environment or use Development user secrets as described in the README. The migration role needs permission to create objects in the intended schema. Generate a reviewable script for deployment. The update command is for a configured local development database.

```sh
dotnet ef migrations script --idempotent --project src/Masar.Infrastructure --startup-project src/Masar.Api
dotnet ef database update --project src/Masar.Infrastructure --startup-project src/Masar.Api
```

The host never migrates on startup. Use a restricted runtime role with read and write access to its tables. Keep the ASP.NET Core Data Protection key ring durable, protected and shared by all instances with the same application name. Losing it prevents redisplay of previously issued QR codes. The database stores a protected token for redisplay and a unique digest for lookup. Keep request and response body logging disabled for login, tickets and scans. Serve the API over HTTPS.

## Backend 1 integration

- Use positive integers for users and transport records. When setting foreign keys directly, save the referenced records to obtain their generated IDs first. Identity uses `Users` and the standard Identity role and claim tables. Create accounts using `UserManager<IdentityUser<int>>` and roles using `RoleManager<IdentityRole<int>>`. Link each student to one account through the unique `Students.UserId`. Assign the exact role `Admin` to authorized administrators. Registration, provisioning, account lifecycle and administrative reads are documented in [USERS-ADMINISTRATION.md](USERS-ADMINISTRATION.md); route and schedule management are documented in [README.md](README.md#routes-and-trip-scheduling-backend-1--group-2).
- Each village or city can have many stops. A university stop has a matching `UniversityId`. Supply a separate Route for each direction, with unique ordered RouteStops and nonnegative arrival offsets in minutes. Outbound passengers alight at the route university. Return passengers board there. Both selections use **route stop IDs**. Publish a new route for changes to an existing itinerary so manifests and tickets stay consistent.
- Create a Scheduled trip via POST /admin/trips with UTC-normalized departure and explicit arrival, an active route, an active bus, positive fare and capacity copied from the bus at scheduling. Start with zero occupied seats. A bus update leaves all trip snapshots intact. Deactivation closes sales on associated trips. Cancel the trip explicitly to refund passengers. Admins transition Scheduled → InProgress with POST /admin/trips/{id}/start and InProgress → Completed with POST /admin/trips/{id}/complete. Use the cancellation operation for service cancellation.
- Accounts need an Identity password and security stamp. This MVP login does not issue tokens for accounts with two-factor authentication enabled. Supply `Jwt__SigningKey` as base64 of at least 32 cryptographically random bytes, or set `Jwt:SigningKey` in user secrets. Without a key login returns 503 and protected operations remain closed. Tokens expire in 30 minutes. Account lockout, security stamp and current roles are checked on authenticated requests.
- `MockPayment__Decline=true` simulates provider declines. The default mock accepts purchases without collecting real money. Use this deployment for MVP simulations only. New attempts after a decline require a new idempotency key.

## HTTP contract

Use the base path `/api/v1`. The Development Scalar UI at `/scalar/v1` includes the bearer scheme. Send JSON with enum names as strings. Login accepts `userName` and `password` and returns `token` and `expiresAt`. Send `Authorization: Bearer <token>` for all remaining operations.

| Access | Method and path | Behavior |
| --- | --- | --- |
| Public | POST /auth/login | Authenticate an existing account |
| Admin | GET, POST /admin/buses | List or create using ownerId, name, plateNumber, capacity and isActive |
| Admin | GET, PUT /admin/buses/{id} | Read or replace bus details, including activation |
| Admin | GET, POST /admin/buses/{id}/members | List member IDs or add a userId |
| Admin | DELETE /admin/buses/{id}/members/{userId} | Remove after active assignments are cleared |
| Admin | GET, PUT /admin/trips/{id}/staff | Read IDs or replace with a userIds array, empty to clear |
| Admin | POST /admin/trips/{id}/cancel | Supply a reason of up to 500 characters |
| Student | POST /tickets/purchase | Issue or replay the student's ticket |
| Student | GET /tickets, GET /tickets/{id} | List without tokens or read one ticket |
| Student | GET /tickets/{id}/qr | Render an issued ticket as a PNG |
| Student | POST /tickets/{id}/cancel | Cancel and refund to wallet |
| Student | GET /payments, GET /payments/{id} | Read own payment attempts and refund status |
| Student | GET /wallet, GET /wallet/transactions | Read balance and newest ledger entries first |
| Signed in | GET /staff/trips | List own assignments |
| Assigned staff | GET /staff/trips/{id}/manifest | Ordered stops, arrival times, passenger counts and shouldStop |
| Assigned staff | POST /staff/trips/{id}/scan | Supply qrToken, receive result |

Bus ownership or membership allows assignment. Scans and manifests require an explicit assignment even for admins. A valid scan consumes the ticket. Send only `qrToken` from the QR payload. The code contains a random token and has no time limit. The backend verifies the payment, trip, assignment and current ticket status on every scan.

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

The ticket number is the generated ticket ID. The response shows the status after verification. The result is Valid, AlreadyUsed, Cancelled, WrongTrip or Invalid. Only Valid permits boarding. Unknown tokens and WrongTrip return a null ticket to protect passenger information. Unassigned staff receive 403. Populate Students.FullName and Routes.Name through Backend 1 and Buses.Name through bus management. Missing names remain null until populated.

Example purchase with illustrative IDs

```json
{
  "tripId": 1,
  "boardingRouteStopId": 21,
  "alightingRouteStopId": 22,
  "paymentMethod": "Mock",
  "idempotencyKey": "4d6eeba1-c202-4580-a9e6-477ee0c22826"
}
```

Choose either Mock or InternalWallet. The server takes the fare from the trip. Reuse the same key and payload when retrying an attempt. The student and key identify one recorded payment, including declines. A replay returns current ticket status, so used and cancelled tickets never redisplay a token. Validation failures before payment create no charge. Business errors use Problem Details with a stable title. Invalid input returns 400, missing credentials 401, declined payment 402, denied access 403, missing or another student's resource 404, and conflicting state or key reuse 409.

## Confirmed cancellation and verification policies

Students may cancel an issued ticket for a scheduled trip through exactly 30 minutes after successful purchase, strictly before departure. The singleton SystemSettings.CancellationWindowMinutes defaults to 30 and is read at cancellation. A successful cancellation releases one seat and credits the full payment to the wallet once. Service cancellation before departure refunds issued tickets regardless of the student window. Used tickets remain paid.

A paid, unused ticket can be consumed once on its assigned Scheduled or InProgress trip. Cancelled or Completed trips are closed to verification. Keep trip status current because the departure clock does not disable scanning. Departure and stop offsets still determine manifest arrival estimates. Login token expiry is independent of QR verification.

## Transaction and test notes

Seat changes, cancellation and scans lock the trip row before acting. Wallet mutations and idempotency checks lock the student row, including first wallet creation. Service cancellations lock all affected students in ID order. The wallet, ledger, payment, ticket and seat updates commit together. Unique indexes guard against duplicate active tickets, attempts, refund entries and valid scans. The mock is local and has no external settlement. A real payment integration would require its own retry and settlement design.

Set `MASAR_TEST_CONNECTION` through your local secret mechanism to an isolated PostgreSQL database whose test role can create schemas. Run `dotnet test Masar.sln`. Each database test uses a fresh generated schema and drops that schema on disposal. Tests apply the migration, check for model drift and use real PostgreSQL locks. HTTP tests create temporary Identity accounts and signing material at runtime.
