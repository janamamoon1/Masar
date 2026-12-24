using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Mvc;
using QRCoder;

namespace Masar.Api.Controllers;

[Route("api/v1/tickets")]
public sealed class TicketsController(TicketService service) : ApiController
{
    [HttpGet]
    public Task<List<TicketView>> List(CancellationToken ct) => service.Tickets(UserId, ct);

    [HttpGet("{id:int}")]
    public Task<TicketView> Details(int id, CancellationToken ct) => service.Details(UserId, id, ct);

    [HttpGet("{id:int}/qr")]
    [Produces("image/png")]
    public async Task<IActionResult> Qr(int id, CancellationToken ct)
    {
        var ticket = await service.Details(UserId, id, ct);
        if (ticket.QrToken == null)
            throw new RuleException("TicketNotIssued");

        var png = PngByteQRCodeHelper.GetQRCode(ticket.QrToken, QRCodeGenerator.ECCLevel.Q, 10);
        return File(png, "image/png");
    }

    [EndpointDescription("Cancel an issued ticket by its configured cancellation deadline. Creates a pending refund for administrative processing.")]
    [HttpPost("{id:int}/cancel")]
    public Task<TicketView> Cancel(int id, CancellationToken ct) => service.Cancel(UserId, id, ct);
}
