using Masar.Application;

namespace Masar.Infrastructure;

public sealed class MockPaymentProvider(bool decline) : IPaymentProvider
{
    public Task<bool> Charge(Guid paymentId, decimal amount, CancellationToken ct)
    {
        ct.ThrowIfCancellationRequested();
        return Task.FromResult(!decline && paymentId != Guid.Empty && amount > 0);
    }
}
