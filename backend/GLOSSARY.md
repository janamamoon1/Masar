# MASAR bus ticketing

Students buy digital tickets for scheduled university transport.

## Language

**Route**

An ordered path in one direction between a university and the communities it serves.

**Route stop**

A visit to a designated stop on a route, with an expected arrival time relative to departure.

**Trip**

A scheduled run of a route with an assigned bus, capacity and fare.

**Ticket**

A student's paid right to board and alight at specified route stops. It occupies one seat for the whole trip until cancelled.

**Trip staff**

Assigned bus owners and staff can check tickets. Only assigned owners can read trip manifests and validation history.

**Booking**

A temporary seat hold at the scheduled fare, valid for up to ten minutes by default and capped at the sales cutoff.

**Mock refund**

A full-fare cancellation record awaiting administrative completion. It does not transfer funds.

**Ticket number**

The unique reference for a purchased ticket, distinct from the private code presented for boarding.

**Cancellation window**

By default, students may cancel unused tickets until exactly two hours before departure. Cancellation queues a pending mock refund.

**Ticket verification**

An online check by assigned staff. A successful check marks the ticket used. By default scanning opens 60 minutes before departure and closes 30 minutes after departure.
