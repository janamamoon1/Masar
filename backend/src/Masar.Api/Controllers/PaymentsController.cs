using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Route("api/v1/payments")]
public sealed class PaymentsController(TicketService service) : ApiController
{
    [HttpGet]
    public Task<List<PaymentView>> List(CancellationToken ct) => service.Payments(UserId, ct);

    [HttpGet("{id:guid}")]
    public Task<PaymentView> Details(Guid id, CancellationToken ct) => service.PaymentDetails(UserId, id, ct);
}
