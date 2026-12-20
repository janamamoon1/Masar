using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed partial class TicketService
{
    public async Task<TicketView> Cancel(Guid userId, Guid id, CancellationToken ct)
    {
        var studentId = await wallets.StudentId(userId, ct);
        var tripId = await db.Tickets.Where(t => t.Id == id && t.StudentId == studentId)
            .Select(t => (Guid?)t.TripId).SingleOrDefaultAsync(ct)
            ?? throw new RuleException("TicketNotFound", ErrorKind.Missing);

        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(tripId, ct);
        var ticket = await db.Tickets.Include(t => t.Payment).SingleAsync(t => t.Id == id, ct);
        if (ticket.Status != TicketStatus.Issued || trip.Status != TripStatus.Scheduled)
            throw new RuleException("TicketNotCancellable");

        var balances = await wallets.LockRefundWallets([studentId], ct);
        var settings = await db.SystemSettings.SingleAsync(ct);
        var now = clock.GetUtcNow();
        TicketPolicy.CheckCancellation(ticket.IssuedAt, trip.DepartureAt, now, settings);
        CancelAndRefund(userId, trip, ticket, balances[studentId], now);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return View(ticket);
    }

    public async Task CancelTrip(Guid actor, Guid tripId, CancelTripRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Reason) || request.Reason.Length > 500)
            throw new RuleException("InvalidReason", ErrorKind.Invalid);

        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var trip = await db.LockTrip(tripId, ct);
        if (trip.Status == TripStatus.Cancelled)
            return;
        if (trip.Status != TripStatus.Scheduled || trip.DepartureAt <= clock.GetUtcNow())
            throw new RuleException("TripAlreadyDeparted");

        var tickets = await db.Tickets.Include(t => t.Payment)
            .Where(t => t.TripId == tripId && t.Status == TicketStatus.Issued).ToListAsync(ct);
        var balances = await wallets.LockRefundWallets(tickets.Select(t => t.StudentId).ToArray(), ct);
        var now = clock.GetUtcNow();
        if (now >= trip.DepartureAt)
            throw new RuleException("TripAlreadyDeparted");

        trip.Status = TripStatus.Cancelled;
        trip.CancelledAt = now;
        trip.CancellationReason = request.Reason.Trim();
        foreach (var ticket in tickets)
            CancelAndRefund(actor, trip, ticket, balances[ticket.StudentId], now);
        db.Audit(actor, "TripCancelled", tripId, now);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
    }

    private void CancelAndRefund(Guid actor, Trip trip, Ticket ticket, Wallet wallet, DateTimeOffset now)
    {
        if (ticket.Payment.Status != PaymentStatus.Succeeded)
            throw new RuleException("PaymentNotRefundable");
        ticket.Cancel(now);
        db.WalletTransactions.Add(wallet.Refund(ticket.Payment, now));
        trip.OccupiedSeats--;
        db.Audit(actor, "TicketRefunded", ticket.Id, now);
    }
}
