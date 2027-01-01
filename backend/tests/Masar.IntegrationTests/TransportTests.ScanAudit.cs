using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Masar.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace Masar.IntegrationTests;

public sealed partial class TransportTests
{
    [PostgresFact]
    public async Task UnassignedScanIsRecordedOnlyForAnExistingTrip()
    {
        Task<ScanView> Attempt(int trip) =>
            Run<TripOperations, ScanView>(s => s.Scan(alice, trip, new ScanRequest("unknown"), default));

        var denied = new ScanView(ScanResult.UnauthorizedOperator, null);
        Assert.Equal(denied, await Attempt(first));
        Assert.Equal(denied, await Attempt(int.MaxValue));

        var scan = await Run<AppDbContext, TicketScan>(db => db.TicketScans.SingleAsync());
        Assert.Equal((first, alice, (int?)null, ScanResult.UnauthorizedOperator),
            (scan.TripId, scan.StaffId, scan.TicketId, scan.Result));
    }
}
