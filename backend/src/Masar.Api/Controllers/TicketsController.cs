using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Mvc;
using QRCoder;

namespace Masar.Api.Controllers;

[Route("api/v1/tickets")]
public sealed class TicketsController(TicketService service) : ApiController
{
    [HttpPost("purchase")]
    public Task<TicketView> Purchase(PurchaseRequest request, CancellationToken ct) =>
        service.Purchase(UserId, request, ct);

    [HttpGet]
    public Task<List<TicketView>> List(CancellationToken ct) => service.Tickets(UserId, ct);

    [HttpGet("{id:guid}")]
    public Task<TicketView> Details(Guid id, CancellationToken ct) => service.Details(UserId, id, ct);

    [HttpGet("{id:guid}/qr")]
    [Produces("image/png")]
    public async Task<IActionResult> Qr(Guid id, CancellationToken ct)
    {
        var ticket = await service.Details(UserId, id, ct);
        if (ticket.QrToken == null)
            throw new RuleException("TicketNotIssued");

        var png = PngByteQRCodeHelper.GetQRCode(ticket.QrToken, QRCodeGenerator.ECCLevel.Q, 10);
        return File(png, "image/png");
    }

    [EndpointDescription("Cancel an unused issued ticket before departure within the configured window (30 minutes by default, inclusive). The full payment is refunded to the wallet.")]
    [HttpPost("{id:guid}/cancel")]
    public Task<TicketView> Cancel(Guid id, CancellationToken ct) => service.Cancel(UserId, id, ct);
}
