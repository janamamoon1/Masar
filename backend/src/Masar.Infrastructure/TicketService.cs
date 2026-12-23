using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed partial class TicketService(AppDbContext db, TimeProvider clock, IPaymentProvider provider,
    ITicketTokens tokens, WalletService wallets)
{
    public async Task<TicketView> Purchase(int userId, PurchaseRequest request, CancellationToken ct)
    {
        request.Validate();
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(request.TripId, ct);
        var student = await wallets.LockStudent(userId, ct);

        var prior = await db.Payments.Include(p => p.Ticket)
            .SingleOrDefaultAsync(p => p.StudentId == student.Id && p.IdempotencyKey == request.IdempotencyKey, ct);
        if (prior != null)
        {
            request.EnsureSameRequest(prior);
            if (prior.Status == PaymentStatus.Failed)
                throw new RuleException(prior.FailureCode!, ErrorKind.Declined);
            return View(prior.Ticket!);
        }

        if (trip.Status != TripStatus.Scheduled || trip.DepartureAt <= clock.GetUtcNow() || !trip.Bus.IsActive ||
            !await db.AvailableRoutes().AnyAsync(r => r.Id == trip.RouteId, ct))
            throw new RuleException("SalesClosed");

        var stops = await db.RouteStops.Where(s => s.RouteId == trip.RouteId &&
                (s.Id == request.BoardingRouteStopId || s.Id == request.AlightingRouteStopId))
            .Select(s => new StopChoice(s.Id, s.StopOrder, s.ArrivalOffsetMinutes, s.Stop.UniversityId))
            .ToListAsync(ct);
        TicketPolicy.ValidateStops(stops, request, trip.Route.Direction, trip.Route.UniversityId);
        if (await db.Tickets.AnyAsync(t => t.TripId == trip.Id && t.StudentId == student.Id &&
                t.Status != TicketStatus.Cancelled, ct))
            throw new RuleException("TicketAlreadyExists");
        if (trip.OccupiedSeats >= trip.Capacity)
            throw new RuleException("SoldOut");

        var payment = new Payment
        {
            StudentId = student.Id, TripId = trip.Id, BoardingRouteStopId = request.BoardingRouteStopId,
            AlightingRouteStopId = request.AlightingRouteStopId, Method = request.PaymentMethod,
            IdempotencyKey = request.IdempotencyKey, Amount = trip.Fare, CreatedAt = clock.GetUtcNow()
        };
        db.Payments.Add(payment);
        payment.FailureCode = request.PaymentMethod switch
        {
            PaymentMethod.Mock => await provider.Charge(payment.Amount, ct) ? null : "MockDeclined",
            PaymentMethod.InternalWallet => await wallets.TryDebit(payment, ct) ? null : "InsufficientBalance",
            _ => throw new RuleException("InvalidPaymentMethod", ErrorKind.Invalid)
        };

        if (payment.FailureCode != null)
        {
            payment.Status = PaymentStatus.Failed;
            await db.SaveChangesAsync(ct);
            await tx.CommitAsync(ct);
            throw new RuleException(payment.FailureCode, ErrorKind.Declined);
        }

        // PostgreSQL timestamps retain microseconds. Return the same precision on first issue and replay.
        var now = clock.GetUtcNow();
        now = now.AddTicks(-(now.Ticks % TimeSpan.TicksPerMicrosecond));
        if (now >= trip.DepartureAt)
            throw new RuleException("SalesClosed");

        payment.Status = PaymentStatus.Succeeded;
        var boarding = stops.Single(s => s.Id == request.BoardingRouteStopId);
        var token = tokens.Create();
        var ticket = new Ticket
        {
            StudentId = student.Id, TripId = trip.Id, BoardingRouteStopId = boarding.Id,
            AlightingRouteStopId = request.AlightingRouteStopId, Payment = payment,
            Fare = payment.Amount, IssuedAt = now,
            TokenHash = token.Hash, ProtectedToken = token.Protected
        };
        db.Tickets.Add(ticket);
        trip.OccupiedSeats++;
        // The audit resource ID is available after PostgreSQL inserts the ticket.
        await db.SaveChangesAsync(ct);
        db.Audit(userId, "TicketIssued", ticket.Id, now);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return View(ticket);
    }

    private TicketView View(Ticket t, bool includeToken = true) =>
        new(t.Id, t.TripId, t.BoardingRouteStopId, t.AlightingRouteStopId, t.PaymentId, t.Fare, t.Status,
            t.IssuedAt, t.UsedAt, t.CancelledAt,
            includeToken && t.Status == TicketStatus.Issued ? tokens.Reveal(t.ProtectedToken) : null);

    public async Task<List<TicketView>> Tickets(int userId, CancellationToken ct)
    {
        var studentId = await wallets.StudentId(userId, ct);
        var tickets = await db.Tickets.AsNoTracking().Where(t => t.StudentId == studentId)
            .OrderByDescending(t => t.IssuedAt).ToListAsync(ct);
        return tickets.Select(t => View(t, false)).ToList();
    }

    public async Task<TicketView> Details(int userId, int id, CancellationToken ct)
    {
        var studentId = await wallets.StudentId(userId, ct);
        var ticket = await db.Tickets.AsNoTracking().SingleOrDefaultAsync(t => t.StudentId == studentId && t.Id == id, ct)
            ?? throw new RuleException("TicketNotFound", ErrorKind.Missing);
        return View(ticket);
    }

    private IQueryable<PaymentView> PaymentsFor(int studentId, int? id = null) =>
        db.Payments.Where(p => p.StudentId == studentId && (id == null || p.Id == id)).OrderByDescending(p => p.CreatedAt)
            .Select(p => new PaymentView(p.Id, p.TripId, p.Ticket == null ? null : p.Ticket.Id,
                p.Method, p.Amount, p.Status, p.CreatedAt, p.RefundedAt, p.FailureCode));

    public async Task<List<PaymentView>> Payments(int userId, CancellationToken ct) =>
        await PaymentsFor(await wallets.StudentId(userId, ct)).ToListAsync(ct);

    public async Task<PaymentView> PaymentDetails(int userId, int id, CancellationToken ct) =>
        await PaymentsFor(await wallets.StudentId(userId, ct), id).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("PaymentNotFound", ErrorKind.Missing);
}
