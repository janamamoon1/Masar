# MASAR v1 • Frontend contract

25 December 2026 · [Engineering handoff](HANDOFF.md) · [Ticketing examples](TICKETING.md)

The endpoint and field tables below come from the running Development host's OpenAPI document and the controller and service checks. They cover 82 operations, including liveness. Regenerate clients from `/openapi/v1.json` in Development and apply the access, error and lifecycle rules here. Scalar is at `/scalar/v1`. Neither route is served in Demo, Staging or Production.

## Wire format and access

Prefix the paths below with `/api/v1` except `/health`. Use HTTPS, JSON, camelCase, string enums and integer IDs. A user ID, student ID, stop ID and route-stop ID identify different records. Supply `Authorization: Bearer <token>` for every private operation. Login uses the email as `userName` for newly created accounts. Registration returns a profile. Log in separately. Tokens last 30 minutes. Reauthenticate on 401. There is no refresh or role-discovery endpoint. The token contains a subject and stamp. UI permissions cannot be inferred from it.

| Label | Server check |
| --- | --- |
| Public | No login |
| Signed in | Valid account. Assignments are filtered by current role and relationship |
| Student | Authenticated account linked to a Students row. Bookings, payments, tickets and profile are scoped to that account |
| Admin | Current Admin role |
| Owner | Current BusOwner role, ownership of this bus and explicit trip assignment |
| Operator | Owner or current BusStaff role with bus membership and explicit trip assignment |
| Admin + Owner | Both roles, scoped to owned and assigned trips. An out-of-scope item is hidden |

Use ISO 8601 instants with Z or a numeric offset. Responses use UTC offsets. Encode a plus sign in a query as `%2B`. `travelDate` is YYYY-MM-DD on the Asia/Hebron calendar. `from` is inclusive and `to` exclusive. Lists with `page` default to 1 with `pageSize` 20, maximum 100. `Page.X` returns `{"items":[],"pageNumber":1,"pageSize":20,"hasMore":false}` with X items. Other lists return plain arrays. Query parameters are optional. IDs in braces are required. Times and fares come from the server.

## Operations

| Method and path | Access | Query | JSON body | Success |
| --- | --- | --- | --- | --- |
| `GET /admin/audit-logs` | Admin | actorId, subjectUserId, resourceId, action, from, to, page, pageSize | — | 200 Page.AdminAuditView |
| `GET /admin/audit-logs/{id}` | Admin | — | — | 200 AdminAuditView |
| `GET /admin/buses` | Admin | — | — | 200 Bus[] |
| `POST /admin/buses` | Admin | — | BusRequest | 201 Bus |
| `GET /admin/buses/{id}` | Admin | — | — | 200 Bus |
| `PUT /admin/buses/{id}` | Admin | — | BusRequest | 200 Bus |
| `GET /admin/buses/{id}/members` | Admin | — | — | 200 int[] |
| `POST /admin/buses/{id}/members` | Admin | — | AddMember | 204 empty |
| `DELETE /admin/buses/{id}/members/{userId}` | Admin | — | — | 204 empty |
| `GET /admin/cities` | Admin | — | — | 200 CityView[] |
| `POST /admin/cities` | Admin | — | CatalogNameRequest | 201 CityView |
| `DELETE /admin/cities/{id}` | Admin | — | — | 204 empty |
| `GET /admin/cities/{id}` | Admin | — | — | 200 CityView |
| `PUT /admin/cities/{id}` | Admin | — | CatalogNameRequest | 200 CityView |
| `GET /admin/dashboard` | Admin | — | — | 200 DashboardSummary |
| `GET /admin/payments` | Admin | studentId, tripId, status, from, to, page, pageSize | — | 200 Page.AdminPaymentView |
| `GET /admin/payments/{id}` | Admin | — | — | 200 AdminPaymentView |
| `GET /admin/refunds` | Admin | studentId, tripId, status, page, pageSize | — | 200 Page.AdminRefundView |
| `GET /admin/refunds/{id}` | Admin | — | — | 200 AdminRefundView |
| `POST /admin/refunds/{id}/mock-refund` | Admin | — | — | 200 AdminRefundView |
| `GET /admin/routes` | Admin | universityId, direction, page, pageSize | — | 200 Page.RouteSummary |
| `POST /admin/routes` | Admin | — | RouteRequest | 201 RouteView |
| `GET /admin/routes/{id}` | Admin | — | — | 200 RouteView |
| `PUT /admin/routes/{id}` | Admin | — | RouteRequest | 200 RouteView |
| `PUT /admin/routes/{id}/activation` | Admin | — | RouteActivationRequest | 200 RouteView |
| `GET /admin/settings` | Admin | — | — | 200 SystemSettingsView |
| `PUT /admin/settings` | Admin | — | SystemSettingsView | 200 SystemSettingsView |
| `GET /admin/stops` | Admin | — | — | 200 StopView[] |
| `POST /admin/stops` | Admin | — | StopRequest | 201 StopView |
| `DELETE /admin/stops/{id}` | Admin | — | — | 204 empty |
| `GET /admin/stops/{id}` | Admin | — | — | 200 StopView |
| `PUT /admin/stops/{id}` | Admin | — | StopRequest | 200 StopView |
| `GET /admin/ticket-scans` | Admin + Owner | ticketId, tripId, staffId, result, from, to, page, pageSize | — | 200 Page.AdminScanView |
| `GET /admin/ticket-scans/{id}` | Admin + Owner | — | — | 200 AdminScanView |
| `GET /admin/tickets` | Admin | studentId, tripId, status, from, to, page, pageSize | — | 200 Page.AdminTicketView |
| `GET /admin/tickets/{id}` | Admin | — | — | 200 AdminTicketView |
| `GET /admin/trips` | Admin | universityId, routeId, direction, travelDate, status, page, pageSize | — | 200 Page.TripView |
| `POST /admin/trips` | Admin | — | ScheduleTripRequest | 201 TripView |
| `GET /admin/trips/{id}` | Admin | — | — | 200 TripView |
| `PUT /admin/trips/{id}` | Admin | — | ScheduleTripRequest | 200 TripView |
| `POST /admin/trips/{id}/cancel` | Admin | — | CancelTripRequest | 204 empty |
| `POST /admin/trips/{id}/complete` | Admin | — | — | 200 TripView |
| `GET /admin/trips/{id}/staff` | Admin | — | — | 200 int[] |
| `PUT /admin/trips/{id}/staff` | Admin | — | StaffRequest | 204 empty |
| `POST /admin/trips/{id}/start` | Admin | — | — | 200 TripView |
| `GET /admin/trips/{id}/stops` | Admin | — | — | 200 TripStopView[] |
| `GET /admin/universities` | Admin | — | — | 200 UniversityView[] |
| `POST /admin/universities` | Admin | — | CatalogNameRequest | 201 UniversityView |
| `DELETE /admin/universities/{id}` | Admin | — | — | 204 empty |
| `GET /admin/universities/{id}` | Admin | — | — | 200 UniversityView |
| `PUT /admin/universities/{id}` | Admin | — | CatalogNameRequest | 200 UniversityView |
| `GET /admin/users` | Admin | search, role, isActive, page, pageSize | — | 200 Page.UserView |
| `POST /admin/users` | Admin | — | ProvisionUserRequest | 201 UserView |
| `GET /admin/users/{id}` | Admin | — | — | 200 UserView |
| `PUT /admin/users/{id}/activation` | Admin | — | UserActivationRequest | 200 UserView |
| `PUT /admin/users/{id}/roles` | Admin | — | UserRolesRequest | 200 UserView |
| `POST /auth/login` | Public | — | LoginRequest | 200 AccessToken |
| `POST /auth/register` | Public | — | RegisterStudentRequest | 201 StudentProfileView |
| `POST /bookings` | Student | — | BookingRequest | 200 BookingView |
| `POST /bookings/{id}/pay` | Student | — | PaymentRequest | 200 TicketView |
| `GET /catalog/cities` | Student | — | — | 200 CityView[] |
| `GET /catalog/stops` | Student | — | — | 200 StopView[] |
| `GET /catalog/universities` | Public | — | — | 200 UniversityView[] |
| `GET /health` | Public | — | — | 200 Healthy (text) |
| `GET /payments` | Student | — | — | 200 PaymentView[] |
| `GET /payments/{id}` | Student | — | — | 200 PaymentView |
| `GET /routes` | Student | universityId, direction, page, pageSize | — | 200 Page.RouteSummary |
| `GET /routes/{id}` | Student | — | — | 200 RouteView |
| `GET /staff/trips` | Signed in | — | — | 200 Assignment[] |
| `GET /staff/trips/{id}/manifest` | Owner | — | — | 200 ManifestStop[] |
| `GET /staff/trips/{id}/passengers` | Owner | page, pageSize | — | 200 Page.ManifestPassenger |
| `POST /staff/trips/{id}/scan` | Operator | — | ScanRequest | 200 ScanView |
| `GET /staff/trips/{id}/scans` | Owner | page, pageSize | — | 200 Page.AdminScanView |
| `GET /students/me` | Student | — | — | 200 StudentProfileView |
| `PUT /students/me` | Student | — | UpdateStudentProfileRequest | 200 StudentProfileView |
| `GET /tickets` | Student | — | — | 200 TicketView[] |
| `GET /tickets/{id}` | Student | — | — | 200 TicketView |
| `POST /tickets/{id}/cancel` | Student | — | — | 200 TicketView |
| `GET /tickets/{id}/qr` | Student | — | — | 200 PNG |
| `GET /trips` | Student | universityId, routeId, direction, travelDate, page, pageSize | — | 200 Page.TripView |
| `GET /trips/{id}` | Student | — | — | 200 TripView |
| `GET /trips/{id}/stops` | Student | — | — | 200 TripStopView[] |

## JSON fields

A question mark after a type permits null. An asterisk on an input name means the property may be omitted. Default `isActive` is true. Optional capacity, name and location fields default to null. Send only documented properties. Registration, profile, account, booking, payment, scan and settings bodies reject unknown members. Nested arrays use the indicated object shape. `instant` is a date-time string and `number` is a JSON number. Keep fares to two decimal places.

| Type | Fields or values |
| --- | --- |
| AccessToken | `token: string, expiresAt: instant` |
| AddMember | `userId: int` |
| AdminAuditView | `id: int, actorId: int, action: string, resourceId: int, subjectUserId: int?, createdAt: instant` |
| AdminPaymentView | `id: int, studentId: int, tripId: int, ticketId: int?, bookingId: int?, amount: number, status: PaymentStatus, createdAt: instant, refundedAt: instant?, failureCode: string?, studentName: string?, ticketPrice: number?, refundAmount: number?, refundStatus: RefundStatus?, ticketNumber: int?` |
| AdminRefundView | `id: int, paymentId: int, tripId: int, studentId: int, studentName: string?, ticketNumber: int, ticketPrice: number, paymentStatus: PaymentStatus, amount: number, status: RefundStatus, createdAt: instant, processedById: int?, refundedAt: instant?` |
| AdminScanView | `id: int, ticketId: int?, tripId: int, staffId: int, result: ScanResult, scannedAt: instant` |
| AdminTicketView | `id: int, studentId: int, tripId: int, paymentId: int, boardingRouteStopId: int, alightingRouteStopId: int, fare: number, status: TicketStatus, issuedAt: instant, usedAt: instant?, cancelledAt: instant?, studentName: string?, paymentStatus: PaymentStatus, refundAmount: number?, refundStatus: RefundStatus?, ticketNumber: int` |
| Assignment | `tripId: int, busId: int, routeId: int, departureAt: instant, status: TripStatus` |
| BookingRequest | `tripId: int, boardingRouteStopId: int, alightingRouteStopId: int` |
| BookingView | `id: int, tripId: int, boardingRouteStopId: int, alightingRouteStopId: int, fare: number, createdAt: instant, expiresAt: instant` |
| Bus | `name: string?, ownerId: int, plateNumber: string, capacity: int, isActive: bool, id: int` |
| BusRequest | `ownerId: int, plateNumber: string, capacity: int, isActive*: bool, name*: string?` |
| CancelTripRequest | `reason: string` |
| CatalogNameRequest | `name: string, isActive*: bool` |
| CityView | `id: int, name: string, isActive: bool` |
| DashboardSummary | `users: int, activeUsers: int, students: int, activeBuses: int, trips: StatusCountOfTripStatus[], tickets: StatusCountOfTicketStatus[], payments: StatusCountOfPaymentStatus[], scans: StatusCountOfScanResult[], refunds: StatusCountOfRefundStatus[], auditLogs: int` |
| Direction | `Outbound, Return` |
| LoginRequest | `userName: string, password: string` |
| ManifestPassenger | `ticketNumber: int, studentFullName: string?, boardingRouteStopId: int, alightingRouteStopId: int, status: TicketStatus` |
| ManifestStop | `routeStopId: int, stopId: int, stopName: string, stopOrder: int, expectedArrivalAt: instant, boardingPassengerCount: int, alightingPassengerCount: int, shouldStop: bool` |
| PaymentRequest | `idempotencyKey: string` |
| PaymentStatus | `Succeeded, Failed, Refunded` |
| PaymentView | `id: int, tripId: int, ticketId: int?, bookingId: int?, amount: number, status: PaymentStatus, createdAt: instant, refundedAt: instant?, failureCode: string?, refundStatus: RefundStatus?, refundAmount: number?` |
| ProvisionUserRequest | `email: string, phoneNumber: string, password: string, role: string` |
| RefundStatus | `Pending, Refunded` |
| RegisterStudentRequest | `fullName: string, email: string, phoneNumber: string, password: string, universityId: int` |
| RouteActivationRequest | `isActive: bool` |
| RouteRequest | `name: string, universityId: int, direction: Direction, stops: RouteStopRequest[]` |
| RouteStopRequest | `stopId: int, stopOrder: int, arrivalOffsetMinutes: int` |
| RouteStopView | `routeStopId: int, stopId: int, stopName: string, stopOrder: int, arrivalOffsetMinutes: int, universityId: int?, canBoard: bool, canAlight: bool` |
| RouteSummary | `id: int, name: string?, universityId: int, direction: Direction, isActive: bool` |
| RouteView | `id: int, name: string?, universityId: int, direction: Direction, isActive: bool, stops: RouteStopView[]` |
| ScanRequest | `qrToken: string` |
| ScanResult | `Valid, AlreadyUsed, Invalid, WrongTrip, Cancelled, Expired, UnauthorizedOperator` |
| ScanView | `result: ScanResult, ticket: ScannedTicket?` |
| ScannedTicket | `ticketNumber: int, studentFullName: string?, routeName: string?, travelDirection: Direction, departureAt: instant, boardingStop: string, alightingStop: string, busName: string?, busPlateNumber: string, ticketStatus: TicketStatus` |
| ScheduleTripRequest | `routeId: int, busId: int, departureAt: instant, arrivalAt: instant, fare: number, capacity*: int?` |
| StaffRequest | `userIds: int[]` |
| StatusCountOfPaymentStatus | `status: PaymentStatus, count: int` |
| StatusCountOfRefundStatus | `status: RefundStatus, count: int` |
| StatusCountOfScanResult | `status: ScanResult, count: int` |
| StatusCountOfTicketStatus | `status: TicketStatus, count: int` |
| StatusCountOfTripStatus | `status: TripStatus, count: int` |
| StopRequest | `name: string, cityId: int, universityId*: int?, latitude*: number?, longitude*: number?, isActive*: bool` |
| StopView | `id: int, name: string, cityId: int, universityId: int?, latitude: number?, longitude: number?, isActive: bool` |
| StudentProfileView | `id: int, userId: int, fullName: string?, email: string?, phoneNumber: string?, universityId: int` |
| SystemSettingsView | `cancellationLeadMinutes: int, salesLeadMinutes: int, holdMinutes: int, qrOpeningMinutes: int, qrClosingMinutes: int` |
| TicketStatus | `Issued, Used, Cancelled` |
| TicketView | `id: int, tripId: int, boardingRouteStopId: int, alightingRouteStopId: int, paymentId: int, fare: number, status: TicketStatus, issuedAt: instant, usedAt: instant?, cancelledAt: instant?, qrToken: string?` |
| TripStatus | `Scheduled, InProgress, Completed, Cancelled` |
| TripStopView | `routeStopId: int, stopId: int, stopName: string, stopOrder: int, arrivalOffsetMinutes: int, expectedArrivalAt: instant, canBoard: bool, canAlight: bool` |
| TripView | `id: int, routeId: int, routeName: string?, universityId: int, direction: Direction, busId: int, busName: string?, busPlateNumber: string, departureAt: instant, arrivalAt: instant?, fare: number, capacity: int, occupiedSeats: int, availableSeats: int, status: TripStatus, isBookable: bool, reservedSeats: int` |
| UniversityView | `id: int, name: string, isActive: bool` |
| UpdateStudentProfileRequest | `fullName: string, phoneNumber: string` |
| UserActivationRequest | `isActive: bool` |
| UserRolesRequest | `roles: string[]` |
| UserView | `id: int, userName: string?, email: string?, phoneNumber: string?, isActive: bool, studentId: int?, fullName: string?, universityId: int?, roles: string[]` |

## Worked requests and responses

All examples use synthetic IDs. Replace bracketed secrets and dates at runtime. The examples are independent snapshots of the indicated state.

### Account and profile

`POST /auth/register` checks an active university, email uniqueness, name, phone and Identity password policy. It assigns Student on the server. Successful registration returns 201.

```json
{"fullName":"Demo Student","email":"student@masar.test","phoneNumber":"+12025550103","password":"<user input>","universityId":1}
```

```json
{"id":8,"userId":19,"fullName":"Demo Student","email":"student@masar.test","phoneNumber":"+12025550103","universityId":1}
```

`POST /auth/login` accepts `{"userName":"student@masar.test","password":"<user input>"}` and returns `{"token":"<bearer>","expiresAt":"2027-01-05T09:30:00Z"}`. `PUT /students/me` accepts `{"fullName":"Demo Student","phoneNumber":"+12025550104"}` and returns the updated profile. A phone change may invalidate the token. Use `GET /catalog/universities` before signup.

### Prepare the service

The following are separate Admin requests. Each create returns 201 with the generated ID. Use IDs returned by the server. Catalog DELETE deactivates a row. Replacing a catalog item with `isActive:true` reactivates it. Stop coordinates must be supplied as a pair within ±90 latitude and ±180 longitude.

| Request | Example body |
| --- | --- |
| POST /admin/universities | `{"name":"Demo University"}` |
| POST /admin/cities | `{"name":"Demo City"}` |
| POST /admin/stops | `{"name":"Campus Gate","cityId":1,"universityId":1}` |
| POST /admin/users | `{"email":"staff@masar.test","phoneNumber":"+12025550102","password":"<secret>","role":"BusStaff"}` |
| PUT /admin/users/4/roles | `{"roles":["BusStaff"]}` |
| PUT /admin/users/4/activation | `{"isActive":true}` |
| POST /admin/buses | `{"ownerId":3,"name":"Shuttle","plateNumber":"DEMO-01","capacity":12,"isActive":true}` |
| POST /admin/buses/5/members | `{"userId":4}` |
| POST /admin/routes | `{"name":"To Campus","universityId":1,"direction":"Outbound","stops":[{"stopId":1,"stopOrder":0,"arrivalOffsetMinutes":0},{"stopId":2,"stopOrder":1,"arrivalOffsetMinutes":20}]}` |
| POST /admin/trips | `{"routeId":6,"busId":5,"departureAt":"2027-01-05T12:00:00Z","arrivalAt":"2027-01-05T12:25:00Z","fare":7.50}` |
| PUT /admin/trips/7/staff | `{"userIds":[3,4]}` |
| POST /admin/trips/7/cancel | `{"reason":"Bus unavailable"}` |

Provisioning accepts BusOwner or BusStaff. Role and assignment PUT replace the whole list. Student role tracks the profile. The last usable administrator is protected. Bus membership and user roles are separate. Use both plus assignment. Activation and role changes revoke existing sessions. The admin dashboard supplies grouped counts, including refunds and scans, without a financial ledger.

### Discover, reserve, pay

`GET /trips?universityId=1&travelDate=2027-01-05&page=1&pageSize=20` lists bookable departures. Direct trip and stop lookups can show unavailable trips. Check `isBookable` even if `availableSeats` is positive.

```json
{"items":[{"id":7,"routeId":6,"routeName":"To Campus","universityId":1,"direction":"Outbound","busId":5,"busName":"Shuttle","busPlateNumber":"DEMO-01","departureAt":"2027-01-05T12:00:00Z","arrivalAt":"2027-01-05T12:25:00Z","fare":7.50,"capacity":12,"occupiedSeats":0,"availableSeats":12,"status":"Scheduled","isBookable":true,"reservedSeats":0}],"pageNumber":1,"pageSize":20,"hasMore":false}
```

Choose two ordered `routeStopId` values from `GET /trips/7/stops`. Outbound ends at the associated university, Return starts there. `POST /bookings` accepts `{"tripId":7,"boardingRouteStopId":11,"alightingRouteStopId":12}`. Repeating the same live hold returns its original deadline. Different stops conflict. There is no booking list, refresh or manual release endpoint.

```json
{"id":23,"tripId":7,"boardingRouteStopId":11,"alightingRouteStopId":12,"fare":7.50,"createdAt":"2027-01-05T09:00:00Z","expiresAt":"2027-01-05T09:10:00Z"}
```

`POST /bookings/23/pay` accepts only `{"idempotencyKey":"demo-attempt-001"}`. Generate a unique nonblank key per student and attempt, up to 128 characters. Keep it through uncertain responses. Reuse it on the same booking to recover the ticket's current state or the stored failure. Use a fresh key for a new attempt after a decline while the hold is valid. Cross-booking reuse conflicts. A 409 can mean an expired or closed hold. Check existing payments and tickets before retrying.

```json
{"id":31,"tripId":7,"boardingRouteStopId":11,"alightingRouteStopId":12,"paymentId":29,"fare":7.50,"status":"Issued","issuedAt":"2027-01-05T09:01:00Z","usedAt":null,"cancelledAt":null,"qrToken":"<opaque token>"}
```

`GET /tickets` always omits the secret by returning `qrToken:null`. Use `GET /tickets/31` or fetch the PNG with authorization for an Issued ticket. Avoid URL parameters, persistent browser caches and telemetry for tokens.

### Scan or cancel

An assigned operator sends `{"qrToken":"<opaque token>"}` to `POST /staff/trips/7/scan`. Server time governs the decision. Only `Valid` authorizes boarding. A second scan returns `AlreadyUsed`. Both include ticket details. Early, unknown or otherwise ineligible attempts return `Invalid`. An unused eligible ticket at or after closing gives `Expired`. Other results include `WrongTrip` and `Cancelled`. These six outcomes use 200. An unassigned authenticated operator receives 403 with `{"result":"UnauthorizedOperator","ticket":null}`. Extra fields such as scannedAt cause 400.

```json
{"result":"Valid","ticket":{"ticketNumber":31,"studentFullName":"Demo Student","routeName":"To Campus","travelDirection":"Outbound","departureAt":"2027-01-05T12:00:00Z","boardingStop":"Central Square","alightingStop":"Campus Gate","busName":"Shuttle","busPlateNumber":"DEMO-01","ticketStatus":"Used"}}
```

The owner sees stop counts at `/staff/trips/7/manifest`, including empty terminals. A passenger page at `/staff/trips/7/passengers` may read as follows.

```json
{"items":[{"ticketNumber":31,"studentFullName":"Demo Student","boardingRouteStopId":11,"alightingRouteStopId":12,"status":"Used"}],"pageNumber":1,"pageSize":20,"hasMore":false}
```

For an unused ticket before the deadline, `POST /tickets/31/cancel` has no body and returns the cancelled ticket. Read `GET /payments/29` for refund progress. The administrator finds the refund ID via `GET /admin/refunds?status=Pending` and posts an empty body to `/admin/refunds/37/mock-refund`. Duplicate completion returns 409. Reload the record after an uncertain response.

```json
{"id":37,"paymentId":29,"tripId":7,"studentId":8,"studentName":"Demo Student","ticketNumber":31,"ticketPrice":7.50,"paymentStatus":"Succeeded","amount":7.50,"status":"Refunded","createdAt":"2027-01-05T09:12:00Z","processedById":1,"refundedAt":"2027-01-05T09:15:00Z"}
```

The ticket remains Cancelled. The payment remains Succeeded. Use refundStatus for new refunds. Legacy records can have Refunded payments and null booking or refund links.

### Settings and errors

GET and PUT `/admin/settings` use the same complete shape. All values are integer minutes. Hold must be positive, the others nonnegative, and both QR values cannot be zero together.

```json
{"cancellationLeadMinutes":120,"salesLeadMinutes":30,"holdMinutes":10,"qrOpeningMinutes":60,"qrClosingMinutes":30}
```

Rule failures use Problem Details, for example `{"status":409,"title":"SoldOut"}` with possible additional fields. Binding errors may include an `errors` dictionary. Bearer challenges, throttling and some validation responses can have empty bodies. Check content type before parsing.

| HTTP | Client handling |
| --- | --- |
| 400 | Fix malformed, missing or invalid fields, stop sequence, date range or pagination |
| 401 | Missing, invalid, locked, inactive or stale identity, or invalid login |
| 402 | MockDeclined. A new attempt needs a new key |
| 403 | Missing permission or linked student, or the special scan body above |
| 404 | Missing or inaccessible owned resource, or retired route |
| 409 | Refresh state. Examples include SalesClosed, BookingExpired, BookingClosed, SoldOut, IdempotencyKeyReused, TicketNotCancellable, CancellationClosed, RefundAlreadyProcessed and BusScheduleOverlap |
| 429 | Back off. Per instance per minute, login 10/IP, registration 5/IP, scanning 60/operator with IP fallback |
| 503 | Login signing key unavailable or financial simulation disabled |
| Other 5xx | Avoid blind writes. Reconcile using reads and the original payment key |

## Retired client behavior

Remove `POST /tickets/purchase`, `/wallet`, `/wallet/transactions` and `/admin/wallet-transactions` including detail links. Remove wallet totals, payment method selectors, amount and identity overrides, the old cancellationWindowMinutes setting and any GUID parsing. Use the five timing fields, two-step booking, owner-only manifests and current scan results. Reauthenticate and reload IDs after a database rebaseline. No real charges, refunds or wallet movements occur.
