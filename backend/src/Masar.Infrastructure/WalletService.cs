using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Masar.Infrastructure;

public sealed class WalletService(AppDbContext db)
{
    internal async Task<Guid> StudentId(Guid userId, CancellationToken ct) =>
        await db.Students.Where(s => s.UserId == userId).Select(s => (Guid?)s.Id).SingleOrDefaultAsync(ct)
        ?? throw new RuleException("StudentRequired", ErrorKind.Forbidden);

    // The student row exists even before the first wallet entry. All writers lock it first.
    internal async Task<Student> LockStudent(Guid userId, CancellationToken ct) =>
        await db.Students.FromSql($"SELECT * FROM \"Students\" WHERE \"UserId\" = {userId} FOR NO KEY UPDATE")
            .SingleOrDefaultAsync(ct) ?? throw new RuleException("StudentRequired", ErrorKind.Forbidden);

    public async Task<WalletView> Balance(Guid userId, CancellationToken ct)
    {
        await using var tx = await db.Database.BeginTransactionAsync(ct);
        var student = await LockStudent(userId, ct);
        var wallet = await GetOrCreate(student.Id, ct);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        return new WalletView(wallet.Balance);
    }

    public async Task<List<WalletTransaction>> History(Guid userId, CancellationToken ct)
    {
        var studentId = await StudentId(userId, ct);
        return await db.WalletTransactions.AsNoTracking().Where(e => e.StudentId == studentId)
            .OrderByDescending(e => e.CreatedAt).ThenByDescending(e => e.Id).ToListAsync(ct);
    }

    private async Task<Wallet> GetOrCreate(Guid studentId, CancellationToken ct) =>
        await db.Wallets.FindAsync([studentId], ct) ?? db.Wallets.Add(new Wallet { StudentId = studentId }).Entity;

    internal async Task<bool> TryDebit(Payment payment, CancellationToken ct)
    {
        var wallet = await GetOrCreate(payment.StudentId, ct);
        var entry = wallet.TryPurchase(payment);
        if (entry == null)
            return false;
        db.WalletTransactions.Add(entry);
        return true;
    }

    internal async Task<Dictionary<Guid, Wallet>> LockRefundWallets(Guid[] ids, CancellationToken ct)
    {
        // Two cancelled trips can have overlapping passengers. Always lock in the same order.
        await db.Students.FromSql($"SELECT * FROM \"Students\" WHERE \"Id\" = ANY({ids}) ORDER BY \"Id\" FOR NO KEY UPDATE")
            .LoadAsync(ct);
        var wallets = await db.Wallets.Where(w => ids.Contains(w.StudentId)).ToDictionaryAsync(w => w.StudentId, ct);
        foreach (var id in ids.Where(id => !wallets.ContainsKey(id)))
            wallets.Add(id, db.Wallets.Add(new Wallet { StudentId = id }).Entity);
        return wallets;
    }
}
