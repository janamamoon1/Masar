using Masar.Application;

namespace Masar.Infrastructure;

public sealed class MockPaymentProvider(bool decline) : IPaymentProvider
{
    public Task<bool> Charge(decimal amount, CancellationToken ct)
    {
        ct.ThrowIfCancellationRequested();
        return Task.FromResult(!decline && amount > 0);
    }
}
