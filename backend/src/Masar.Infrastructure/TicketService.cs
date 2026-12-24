using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed partial class TicketService(AppDbContext db, TimeProvider clock, IPaymentProvider provider,
    ITicketTokens tokens, FinancialSimulation simulation)
{
    private async Task<int> StudentId(int userId, CancellationToken ct) =>
        await db.Students.Where(s => s.UserId == userId).Select(s => (int?)s.Id).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("StudentRequired", ErrorKind.Forbidden);

    private async Task<Student> LockStudent(int userId, CancellationToken ct) =>
        await db.Students.FromSql($"SELECT * FROM \"Students\" WHERE \"UserId\" = {userId} FOR NO KEY UPDATE")
            .SingleOrDefaultAsync(ct) ?? throw new RuleException("StudentRequired", ErrorKind.Forbidden);

    private DateTimeOffset Now()
    {
        var now = clock.GetUtcNow();
        return now.AddTicks(-(now.Ticks % TimeSpan.TicksPerMicrosecond));
    }

    private async Task CheckSales(Trip trip, int salesLeadMinutes, CancellationToken ct)
    {
        if (trip.Status != TripStatus.Scheduled || !trip.Bus.IsActive ||
            !await db.AvailableRoutes().AnyAsync(r => r.Id == trip.RouteId, ct) ||
            trip.DepartureAt - Now() <= TimeSpan.FromMinutes(salesLeadMinutes))
            throw new RuleException("SalesClosed");
    }

    public async Task<BookingView> Reserve(int userId, BookingRequest request, CancellationToken ct)
    {
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(request.TripId, ct);
        var student = await LockStudent(userId, ct);
        // A retry must recover a live hold even when a new sales cutoff now blocks new bookings.
        var existing = await db.ActiveBookings(Now()).AsNoTracking()
            .SingleOrDefaultAsync(b => b.TripId == trip.Id && b.StudentId == student.Id, ct);
        if (existing != null)
        {
            await CheckSales(trip, existing.SalesLeadMinutes, ct);
            if (Now() < existing.ExpiresAt)
            {
                if (existing.BoardingRouteStopId != request.BoardingRouteStopId ||
                    existing.AlightingRouteStopId != request.AlightingRouteStopId)
                    throw new RuleException("BookingAlreadyExists");
                return View(existing);
            }
        }
        var settings = await db.SystemSettings.AsNoTracking().SingleAsync(s => s.Id == 1, ct);
        await CheckSales(trip, settings.SalesLeadMinutes, ct);
        var stops = await db.RouteStops.Where(s => s.RouteId == trip.RouteId &&
                (s.Id == request.BoardingRouteStopId || s.Id == request.AlightingRouteStopId))
            .Select(s => new StopChoice(s.Id, s.StopOrder, s.ArrivalOffsetMinutes, s.Stop.UniversityId))
            .ToListAsync(ct);
        TicketPolicy.ValidateStops(stops, request, trip.Route.Direction, trip.Route.UniversityId);
        if (await db.Tickets.AnyAsync(t => t.TripId == trip.Id && t.StudentId == student.Id &&
                t.Status != TicketStatus.Cancelled, ct))
            throw new RuleException("TicketAlreadyExists");

        var now = Now();
        var close = trip.DepartureAt.AddMinutes(-settings.SalesLeadMinutes);
        if (now >= close)
            throw new RuleException("SalesClosed");
        var holds = db.ActiveBookings(now).Where(b => b.TripId == trip.Id);
        if (trip.OccupiedSeats + await holds.CountAsync(ct) >= trip.Capacity)
            throw new RuleException("SoldOut");

        var expires = now.AddMinutes(settings.HoldMinutes);
        var booking = new Booking
        {
            StudentId = student.Id, TripId = trip.Id, BoardingRouteStopId = request.BoardingRouteStopId,
            AlightingRouteStopId = request.AlightingRouteStopId, Fare = trip.Fare,
            SalesLeadMinutes = settings.SalesLeadMinutes, CreatedAt = now, ExpiresAt = expires < close ? expires : close
        };
        db.Bookings.Add(booking);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return View(booking);
    }

    private static BookingView View(Booking b) =>
        new(b.Id, b.TripId, b.BoardingRouteStopId, b.AlightingRouteStopId, b.Fare, b.CreatedAt, b.ExpiresAt);

    public async Task<TicketView> Pay(int userId, int id, PaymentRequest request, CancellationToken ct)
    {
        simulation.RequireEnabled();
        request.Validate();
        var studentId = await StudentId(userId, ct);
        var tripId = await db.Bookings.Where(b => b.Id == id && b.StudentId == studentId)
            .Select(b => (int?)b.TripId).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("BookingNotFound", ErrorKind.Missing);

        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(tripId, ct);
        await LockStudent(userId, ct);
        var prior = await db.Payments.Include(p => p.Ticket)
            .SingleOrDefaultAsync(p => p.StudentId == studentId && p.IdempotencyKey == request.IdempotencyKey, ct);
        if (prior != null)
        {
            if (prior.BookingId != id)
                throw new RuleException("IdempotencyKeyReused");
            if (prior.Status == PaymentStatus.Failed)
                throw PaymentError(prior.FailureCode!);
            return View(prior.Ticket!);
        }

        var booking = await db.Bookings.SingleAsync(b => b.Id == id, ct);
        if (booking.PaidAt != null || booking.ReleasedAt != null)
            throw new RuleException("BookingClosed");
        await CheckSales(trip, booking.SalesLeadMinutes, ct);
        var settings = await db.SystemSettings.AsNoTracking().SingleAsync(s => s.Id == 1, ct);
        var start = Now();
        if (start >= booking.ExpiresAt)
            throw new RuleException("BookingExpired");
        if (trip.OccupiedSeats >= trip.Capacity)
            throw new RuleException("SoldOut");

        var payment = new Payment
        {
            StudentId = studentId, TripId = trip.Id, BookingId = id, Method = PaymentMethod.Mock,
            BoardingRouteStopId = booking.BoardingRouteStopId, AlightingRouteStopId = booking.AlightingRouteStopId,
            IdempotencyKey = request.IdempotencyKey, Amount = booking.Fare, CreatedAt = start
        };
        db.Payments.Add(payment);
        var accepted = await provider.Charge(payment.Amount, ct);
        // The mock has no external side effects. Decide under the trip lock after it returns.
        var now = Now();
        if (!accepted || now >= booking.ExpiresAt)
        {
            payment.Status = PaymentStatus.Failed;
            payment.FailureCode = accepted ? "BookingExpired" : "MockDeclined";
            await db.SaveChangesAsync(ct);
            await tx.CommitAsync(ct);
            throw PaymentError(payment.FailureCode);
        }

        booking.PaidAt = now;
        payment.Status = PaymentStatus.Succeeded;
        var token = tokens.Create();
        var ticket = new Ticket
        {
            StudentId = studentId, TripId = trip.Id, BoardingRouteStopId = booking.BoardingRouteStopId,
            AlightingRouteStopId = booking.AlightingRouteStopId, Payment = payment,
            CancellationLeadMinutes = settings.CancellationLeadMinutes,
            QrOpeningMinutes = settings.QrOpeningMinutes, QrClosingMinutes = settings.QrClosingMinutes,
            Fare = payment.Amount, IssuedAt = now, TokenHash = token.Hash, ProtectedToken = token.Protected
        };
        db.Tickets.Add(ticket);
        trip.OccupiedSeats++;
        await db.SaveChangesAsync(ct);
        db.Audit(userId, "TicketIssued", ticket.Id, now);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return View(ticket);
    }

    private static RuleException PaymentError(string code) =>
        code == "BookingExpired" ? new RuleException(code) : new RuleException(code, ErrorKind.Declined);

    private TicketView View(Ticket t, bool includeToken = true) =>
        new(t.Id, t.TripId, t.BoardingRouteStopId, t.AlightingRouteStopId, t.PaymentId, t.Fare, t.Status,
            t.IssuedAt, t.UsedAt, t.CancelledAt,
            includeToken && t.Status == TicketStatus.Issued ? tokens.Reveal(t.ProtectedToken) : null);

    public async Task<List<TicketView>> Tickets(int userId, CancellationToken ct)
    {
        var studentId = await StudentId(userId, ct);
        var tickets = await db.Tickets.AsNoTracking().Where(t => t.StudentId == studentId)
            .OrderByDescending(t => t.IssuedAt).ToListAsync(ct);
        return tickets.Select(t => View(t, false)).ToList();
    }

    public async Task<TicketView> Details(int userId, int id, CancellationToken ct)
    {
        var studentId = await StudentId(userId, ct);
        var ticket = await db.Tickets.AsNoTracking().SingleOrDefaultAsync(t => t.StudentId == studentId && t.Id == id, ct)
            ?? throw new RuleException("TicketNotFound", ErrorKind.Missing);
        return View(ticket);
    }

    private IQueryable<PaymentView> PaymentsFor(int studentId, int? id = null) =>
        db.Payments.Where(p => p.StudentId == studentId && (id == null || p.Id == id)).OrderByDescending(p => p.CreatedAt)
            .Select(p => new PaymentView(p.Id, p.TripId, p.Ticket == null ? null : p.Ticket.Id,
                p.BookingId, p.Amount, p.Status, p.CreatedAt, p.Refund == null ? p.RefundedAt : p.Refund.RefundedAt,
                p.FailureCode, p.Refund == null ? null : p.Refund.Status, p.Refund == null ? null : p.Refund.Amount));

    public async Task<List<PaymentView>> Payments(int userId, CancellationToken ct) =>
        await PaymentsFor(await StudentId(userId, ct)).ToListAsync(ct);

    public async Task<PaymentView> PaymentDetails(int userId, int id, CancellationToken ct) =>
        await PaymentsFor(await StudentId(userId, ct), id).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("PaymentNotFound", ErrorKind.Missing);
}
