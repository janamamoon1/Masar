using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Route("api/v1/bookings")]
public sealed class BookingsController(TicketService service) : ApiController
{
    [HttpPost]
    public Task<BookingView> Reserve(BookingRequest request, CancellationToken ct) =>
        service.Reserve(UserId, request, ct);

    [HttpPost("{id:int}/pay")]
    public Task<TicketView> Pay(int id, PaymentRequest request, CancellationToken ct) =>
        service.Pay(UserId, id, request, ct);
}
