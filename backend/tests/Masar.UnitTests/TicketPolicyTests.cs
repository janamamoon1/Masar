using Masar.Application;
using Masar.Domain;
using Xunit;

namespace Masar.UnitTests;

public sealed class TicketPolicyTests
{
    private static readonly DateTimeOffset Departure = DateTimeOffset.UnixEpoch.AddHours(10);

    [Fact]
    public void CancellationIncludesWindowBoundaryButNeverDeparture()
    {
        var issued = Departure.AddMinutes(-40);
        var settings = new SystemSettings();
        TicketPolicy.CheckCancellation(issued, Departure, issued.AddMinutes(30), settings);
        Assert.Throws<RuleException>(() => TicketPolicy.CheckCancellation(issued, Departure, issued.AddMinutes(31), settings));
        settings.CancellationWindowMinutes = 25;
        Assert.Throws<RuleException>(() => TicketPolicy.CheckCancellation(issued, Departure, issued.AddMinutes(26), settings));
        Assert.Throws<RuleException>(() => TicketPolicy.CheckCancellation(Departure.AddMinutes(-1), Departure, Departure, new()));
    }

    [Theory]
    [InlineData(Direction.Outbound)]
    [InlineData(Direction.Return)]
    public void RequiresOrderedStopsAndCampusOnCorrectEnd(Direction direction)
    {
        var campus = Guid.NewGuid();
        var first = new StopChoice(Guid.NewGuid(), 2, 5, direction == Direction.Return ? campus : null);
        var last = new StopChoice(Guid.NewGuid(), 9, 70, direction == Direction.Outbound ? campus : null);
        var request = new PurchaseRequest(Guid.NewGuid(), first.Id, last.Id, PaymentMethod.Mock, "one");
        TicketPolicy.ValidateStops([first, last], request, direction, campus);
        Assert.Throws<RuleException>(() => TicketPolicy.ValidateStops([first], request, direction, campus));
        Assert.Throws<RuleException>(() => TicketPolicy.ValidateStops([first, last], request, direction, Guid.NewGuid()));
        Assert.Throws<RuleException>(() => TicketPolicy.ValidateStops([first, last], request with
            { BoardingRouteStopId = last.Id, AlightingRouteStopId = first.Id }, direction, campus));
    }

    [Fact]
    public void BusRequiresPositiveCapacityAndNormalizesPlates()
    {
        var request = new BusRequest(Guid.NewGuid(), " ab-25 ", 20);
        Assert.Equal("AB-25", request.ValidatePlate());
        Assert.Throws<RuleException>(() => (request with { Capacity = 0 }).ValidatePlate());
    }
}
