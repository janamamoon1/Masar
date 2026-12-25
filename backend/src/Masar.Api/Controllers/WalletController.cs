using Masar.Application;
using Masar.Domain;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Route("api/v1/wallet")]
public sealed class WalletController(WalletService service) : ApiController
{
    [HttpGet]
    public Task<WalletView> Balance(CancellationToken ct) => service.Balance(UserId, ct);

    [HttpGet("transactions")]
    public Task<List<WalletTransaction>> History(CancellationToken ct) => service.History(UserId, ct);
}
