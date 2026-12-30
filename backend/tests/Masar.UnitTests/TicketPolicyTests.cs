using Masar.Application;
using Masar.Domain;
using Xunit;

namespace Masar.UnitTests;

public sealed class TicketPolicyTests
{
    private static readonly DateTimeOffset Departure = DateTimeOffset.UnixEpoch.AddHours(10);

    [Fact]
    public void CancellationIncludesExactlyTwoHoursBeforeDeparture()
    {
        var deadline = Departure.AddHours(-2);
        TicketPolicy.CheckCancellation(Departure, deadline);
        Assert.Throws<RuleException>(() => TicketPolicy.CheckCancellation(Departure, deadline.AddTicks(1)));
        Assert.Throws<RuleException>(() => TicketPolicy.CheckCancellation(Departure, Departure));
    }

    [Theory]
    [InlineData(Direction.Outbound)]
    [InlineData(Direction.Return)]
    public void RequiresOrderedStopsAndCampusOnCorrectEnd(Direction direction)
    {
        const int campus = 1;
        var first = new StopChoice(11, 2, 5, direction == Direction.Return ? campus : null);
        var last = new StopChoice(12, 9, 70, direction == Direction.Outbound ? campus : null);
        var request = new BookingRequest(21, first.Id, last.Id);
        TicketPolicy.ValidateStops([first, last], request, direction, campus);
        Assert.Throws<RuleException>(() => TicketPolicy.ValidateStops([first], request, direction, campus));
        Assert.Throws<RuleException>(() => TicketPolicy.ValidateStops([first, last], request, direction, 2));
        Assert.Throws<RuleException>(() => TicketPolicy.ValidateStops([first, last], request with
            { BoardingRouteStopId = last.Id, AlightingRouteStopId = first.Id }, direction, campus));
    }

    [Fact]
    public void SettingsRequirePositiveHoldNonnegativeOffsetsAndANonemptyScanWindow()
    {
        var settings = new SystemSettingsView(120, 30, 10, 60, 30);
        foreach (var invalid in new[] { settings with { HoldMinutes = 0 }, settings with { SalesLeadMinutes = -1 },
            settings with { CancellationLeadMinutes = -1 }, settings with { QrOpeningMinutes = -1 },
            settings with { QrClosingMinutes = -1 }, settings with { QrOpeningMinutes = 0, QrClosingMinutes = 0 } })
            Assert.Equal(ErrorKind.Invalid, Assert.Throws<RuleException>(invalid.Validate).Kind);
        (settings with { QrOpeningMinutes = 0, SalesLeadMinutes = 0 }).Validate();
        (settings with { QrClosingMinutes = 0, CancellationLeadMinutes = 0 }).Validate();
    }

    [Fact]
    public void BusRequiresPositiveCapacityAndNormalizesPlates()
    {
        var request = new BusRequest(1, " ab-25 ", 20);
        Assert.Equal("AB-25", request.ValidatePlate());
        Assert.Throws<RuleException>(() => (request with { Capacity = 0 }).ValidatePlate());
    }
}
