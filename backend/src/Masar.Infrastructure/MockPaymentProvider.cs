using Masar.Application;

namespace Masar.Infrastructure;

public sealed class FinancialSimulation(bool enabled)
{
    public void RequireEnabled()
    {
        if (!enabled)
            throw new RuleException("FinancialSimulationDisabled", ErrorKind.Unavailable);
    }
}

public sealed class MockPaymentProvider(bool decline, FinancialSimulation simulation) : IPaymentProvider
{
    public Task<bool> Charge(decimal amount, CancellationToken ct)
    {
        simulation.RequireEnabled();
        ct.ThrowIfCancellationRequested();
        return Task.FromResult(!decline && amount > 0);
    }
}
