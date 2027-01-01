using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed class TripSchedulingService(AppDbContext db, RouteService routes, TimeProvider clock)
{
    public Task<Page<TripView>> List(bool student, int? universityId, int? routeId, Direction? direction,
        DateOnly? travelDate, TripStatus? status, int page, int pageSize, CancellationToken ct)
    {
        if ((direction.HasValue && !Enum.IsDefined(direction.Value)) || (status.HasValue && !Enum.IsDefined(status.Value)))
            throw new RuleException("InvalidTripFilter", ErrorKind.Invalid);
        var now = clock.GetUtcNow();
        var query = db.Trips.AsNoTracking().Where(t =>
            (!universityId.HasValue || t.Route.UniversityId == universityId) &&
            (!routeId.HasValue || t.RouteId == routeId) && (!direction.HasValue || t.Route.Direction == direction) &&
            (!status.HasValue || t.Status == status));
        if (travelDate.HasValue)
        {
            var (start, end) = TravelDay(travelDate.Value);
            query = query.Where(t => t.DepartureAt >= start && t.DepartureAt < end);
        }
        return Project(query.OrderBy(t => t.DepartureAt).ThenBy(t => t.Id), now, student).ReadPage(page, pageSize, ct);
    }

    public async Task<TripView> Details(int id, CancellationToken ct) =>
        await Project(db.Trips.AsNoTracking().Where(t => t.Id == id), clock.GetUtcNow()).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("TripNotFound", ErrorKind.Missing);

    public async Task<List<TripStopView>> Stops(int id, CancellationToken ct)
    {
        // Read the departure and itinerary in one statement, even if an unsold
        // trip is concurrently reassigned to a different route.
        var trip = await db.Trips.AsNoTracking().Where(t => t.Id == id)
            .Select(t => new
            {
                t.DepartureAt, t.Route.Direction, t.Route.UniversityId,
                Stops = db.RouteStops.Where(s => s.RouteId == t.RouteId).OrderBy(s => s.StopOrder)
                    .Select(s => new { s.Id, s.StopId, s.Stop.Name, s.StopOrder, s.ArrivalOffsetMinutes, s.Stop.UniversityId })
                    .ToList()
            }).SingleOrDefaultAsync(ct) ?? throw new RuleException("TripNotFound", ErrorKind.Missing);
        var firstCampus = trip.Stops.FindIndex(s => s.UniversityId == trip.UniversityId);
        var lastCampus = trip.Stops.FindLastIndex(s => s.UniversityId == trip.UniversityId);
        return trip.Stops.Select((s, index) => new TripStopView(s.Id, s.StopId, s.Name, s.StopOrder,
            s.ArrivalOffsetMinutes, trip.DepartureAt.AddMinutes(s.ArrivalOffsetMinutes),
            trip.Direction == Direction.Outbound ? index < lastCampus : s.UniversityId == trip.UniversityId && index < trip.Stops.Count - 1,
            trip.Direction == Direction.Outbound ? s.UniversityId == trip.UniversityId && index > 0 : firstCampus >= 0 && index > firstCampus)).ToList();
    }

    private IQueryable<TripView> Project(IQueryable<Trip> query, DateTimeOffset now, bool onlyBookable = false)
    {
        var availableRoutes = db.AvailableRoutes();
        var holds = db.ActiveBookings(now);
        var trips = from t in query
                    from settings in db.SystemSettings.Where(s => s.Id == 1)
                    let reserved = holds.Count(b => b.TripId == t.Id)
                    let available = t.Capacity - t.OccupiedSeats - reserved
                    let bookable = t.Status == TripStatus.Scheduled && t.DepartureAt > now.AddMinutes(settings.SalesLeadMinutes) && available > 0 &&
                        t.Bus.IsActive && availableRoutes.Any(r => r.Id == t.RouteId)
                    where !onlyBookable || bookable
                    select new TripView(t.Id, t.RouteId, t.Route.Name, t.Route.UniversityId, t.Route.Direction,
                        t.BusId, t.Bus.Name, t.Bus.PlateNumber, t.DepartureAt, t.ArrivalAt, t.Fare, t.Capacity,
                        t.OccupiedSeats, available, t.Status, bookable, reserved);
        return trips;
    }

    public async Task<TripView> Save(int actor, int? id, ScheduleTripRequest request, CancellationToken ct)
    {
        var departure = UtcMicroseconds(request.DepartureAt);
        var arrival = UtcMicroseconds(request.ArrivalAt);
        if (request.RouteId <= 0 || request.BusId <= 0 || departure <= clock.GetUtcNow() || arrival <= departure ||
            request.Fare <= 0 || request.Fare > 9999999999999999.99m || decimal.Round(request.Fare, 2) != request.Fare ||
            request.Capacity is <= 0)
            throw new RuleException("InvalidTripSchedule", ErrorKind.Invalid);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        // Route -> catalog -> bus -> trip, compatible with fleet's bus -> trip and ticketing's trip -> student.
        var route = await db.LockRoute(request.RouteId, ct);
        if (!route.IsActive)
            throw new RuleException("InactiveRoute", ErrorKind.Invalid);
        var lastOffset = await routes.ValidateExisting(route, ct);
        if ((arrival - departure).TotalMinutes < lastOffset)
            throw new RuleException("ArrivalBeforeLastStop", ErrorKind.Invalid);
        // For reassignment, lock both buses in ascending order. Re-read the trip after locking.
        var originalBusId = id.HasValue ? await db.Trips.Where(t => t.Id == id).Select(t => (int?)t.BusId).SingleOrDefaultAsync(ct) : null;
        if (id.HasValue && originalBusId == null)
            throw new RuleException("TripNotFound", ErrorKind.Missing);
        var busIds = new[] { originalBusId ?? request.BusId, request.BusId }.Distinct().Order().ToArray();
        Bus bus = null!;
        foreach (var busId in busIds)
        {
            var lockedBus = await db.LockBus(busId, ct);
            if (busId == request.BusId) bus = lockedBus;
        }
        if (!bus.IsActive)
            throw new RuleException("InactiveBus", ErrorKind.Invalid);
        Trip? trip = id.HasValue ? await db.LockTrip(id.Value, ct) : null;
        var capacity = request.Capacity ?? (trip?.BusId == bus.Id ? trip.Capacity : bus.Capacity);
        if (capacity > bus.Capacity)
            throw new RuleException("CapacityExceedsBus", ErrorKind.Invalid);
        if (departure <= clock.GetUtcNow())
            throw new RuleException("InvalidTripSchedule", ErrorKind.Invalid);
        if (trip != null)
        {
            if (trip.BusId != originalBusId || trip.Status != TripStatus.Scheduled || trip.DepartureAt <= clock.GetUtcNow())
                throw new RuleException("TripNotEditable");
            // Payment attempts (including declined attempts) reference stop IDs and fare.
            // Only explicit legacy end-time completion may be made without changing issued details.
            var changed = trip.RouteId != route.Id || trip.BusId != bus.Id || trip.DepartureAt != departure ||
                trip.Capacity != capacity || trip.Fare != request.Fare || (trip.ArrivalAt.HasValue && trip.ArrivalAt != arrival);
            if (changed && (trip.OccupiedSeats != 0 || await db.ActiveBookings(clock.GetUtcNow()).AnyAsync(b => b.TripId == trip.Id, ct) ||
                await db.Payments.AnyAsync(p => p.TripId == trip.Id, ct) ||
                await db.Tickets.AnyAsync(t => t.TripId == trip.Id, ct) || await db.TicketScans.AnyAsync(s => s.TripId == trip.Id, ct)))
                throw new RuleException("TripHasHistory");
            if (trip.BusId != bus.Id && await db.TripStaff.AnyAsync(s => s.TripId == trip.Id, ct))
                throw new RuleException("RemoveTripStaffFirst");
        }
        // Half-open [departure, arrival) intervals allow back-to-back trips. Unknown legacy
        // active ends conservatively block subsequent scheduling rather than inventing a duration.
        if (await db.Trips.AnyAsync(t => t.BusId == bus.Id && (!id.HasValue || t.Id != id) &&
            t.Status != TripStatus.Cancelled && t.DepartureAt < arrival &&
            (t.ArrivalAt > departure || (t.ArrivalAt == null && t.Status != TripStatus.Completed)), ct))
            throw new RuleException("BusScheduleOverlap");
        if (trip == null)
        {
            trip = new Trip { RouteId = route.Id, BusId = bus.Id, DepartureAt = departure, ArrivalAt = arrival,
                Capacity = capacity, Fare = request.Fare, Status = TripStatus.Scheduled };
            db.Trips.Add(trip);
        }
        else
        {
            trip.RouteId = route.Id;
            trip.BusId = bus.Id;
            trip.DepartureAt = departure;
            trip.ArrivalAt = arrival;
            trip.Capacity = capacity;
            trip.Fare = request.Fare;
        }
        await db.SaveChangesAsync(ct);
        db.Audit(actor, id.HasValue ? "TripUpdated" : "TripScheduled", trip.Id, clock.GetUtcNow());
        await db.SaveChangesAsync(ct);
        var view = await Details(trip.Id, ct);
        await tx.CommitAsync(ct);
        return view;
    }

    public async Task<TripView> Transition(int actor, int id, TripStatus target, CancellationToken ct)
    {
        if (target is not (TripStatus.InProgress or TripStatus.Completed))
            throw new RuleException("InvalidTripTransition", ErrorKind.Invalid);
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var currentBus = await db.Trips.Where(t => t.Id == id).Select(t => (int?)t.BusId).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("TripNotFound", ErrorKind.Missing);
        // Same bus/trip lock order as fleet and scheduling; purchase/scan/cancel already lock the trip.
        await db.LockBus(currentBus, ct);
        var trip = await db.LockTrip(id, ct);
        if (trip.BusId != currentBus || (target == TripStatus.InProgress && trip.Status != TripStatus.Scheduled) ||
            (target == TripStatus.Completed && trip.Status != TripStatus.InProgress))
            throw new RuleException("InvalidTripTransition");
        if (target == TripStatus.InProgress && await db.Trips.AnyAsync(t => t.BusId == currentBus &&
            t.Id != id && t.Status == TripStatus.InProgress, ct))
            throw new RuleException("BusAlreadyInProgress");
        if (target == TripStatus.InProgress)
            await db.ReleaseBookings(id, clock.GetUtcNow(), ct);
        trip.Status = target;
        db.Audit(actor, target == TripStatus.InProgress ? "TripStarted" : "TripCompleted", id, clock.GetUtcNow());
        await db.SaveChangesAsync(ct);
        var view = await Details(id, ct);
        await tx.CommitAsync(ct);
        return view;
    }

    private static DateTimeOffset UtcMicroseconds(DateTimeOffset value) =>
        value.ToUniversalTime().AddTicks(-(value.Ticks % TimeSpan.TicksPerMicrosecond));

    private static (DateTimeOffset Start, DateTimeOffset End) TravelDay(DateOnly date)
    {
        if (date == DateOnly.MinValue || date == DateOnly.MaxValue)
            throw new RuleException("InvalidTravelDate", ErrorKind.Invalid);
        var zone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Hebron");
        DateTimeOffset Boundary(DateOnly day)
        {
            var local = day.ToDateTime(TimeOnly.MinValue);
            while (zone.IsInvalidTime(local)) local = local.AddMinutes(1);
            if (zone.IsAmbiguousTime(local))
                return new DateTimeOffset(local, zone.GetAmbiguousTimeOffsets(local).Max()).ToUniversalTime();
            return new DateTimeOffset(TimeZoneInfo.ConvertTimeToUtc(local, zone));
        }
        return (Boundary(date), Boundary(date.AddDays(1)));
    }
}
