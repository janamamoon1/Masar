using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed partial class TicketService
{
    public async Task<TicketView> Cancel(int userId, int id, CancellationToken ct)
    {
        var studentId = await StudentId(userId, ct);
        var tripId = await db.Tickets.Where(t => t.Id == id && t.StudentId == studentId)
            .Select(t => (int?)t.TripId).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("TicketNotFound", ErrorKind.Missing);

        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(tripId, ct);
        var ticket = await db.Tickets.Include(t => t.Payment).SingleAsync(t => t.Id == id, ct);
        if (ticket.Status != TicketStatus.Issued || trip.Status != TripStatus.Scheduled)
            throw new RuleException("TicketNotCancellable");

        var now = Now();
        TicketPolicy.CheckCancellation(trip.DepartureAt, now, ticket.CancellationLeadMinutes);
        CancelAndQueueRefund(userId, trip, ticket, now);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return View(ticket);
    }

    public async Task CancelTrip(int actor, int tripId, CancelTripRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Reason) || request.Reason.Length > 500 || request.Reason.Contains('\0'))
            throw new RuleException("InvalidReason", ErrorKind.Invalid);

        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(tripId, ct);
        if (trip.Status == TripStatus.Cancelled)
            return;
        if (trip.Status != TripStatus.Scheduled || trip.DepartureAt <= clock.GetUtcNow())
            throw new RuleException("TripAlreadyDeparted");

        var tickets = await db.Tickets.Include(t => t.Payment)
            .Where(t => t.TripId == tripId && t.Status == TicketStatus.Issued).ToListAsync(ct);
        var now = Now();
        if (now >= trip.DepartureAt)
            throw new RuleException("TripAlreadyDeparted");

        await db.ReleaseBookings(tripId, now, ct);
        trip.Status = TripStatus.Cancelled;
        trip.CancelledAt = now;
        trip.CancellationReason = request.Reason.Trim();
        foreach (var ticket in tickets)
            CancelAndQueueRefund(actor, trip, ticket, now);
        db.Audit(actor, "TripCancelled", tripId, now);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
    }

    private void CancelAndQueueRefund(int actor, Trip trip, Ticket ticket, DateTimeOffset now)
    {
        if (ticket.Payment.Status != PaymentStatus.Succeeded || ticket.Payment.Amount != ticket.Fare ||
            ticket.Payment.StudentId != ticket.StudentId || ticket.Payment.TripId != trip.Id)
            throw new RuleException("PaymentNotRefundable");
        ticket.Cancel(now);
        trip.OccupiedSeats--;
        db.Refunds.Add(new Refund { PaymentId = ticket.PaymentId, Amount = ticket.Payment.Amount, CreatedAt = now });
        db.Audit(actor, "TicketCancelled", ticket.Id, now);
    }
}
