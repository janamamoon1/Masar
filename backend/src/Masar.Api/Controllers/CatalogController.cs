using Masar.Application;
using Masar.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Masar.Api.Controllers;

[Route("api/v1/catalog")]
public sealed class CatalogController(CatalogService catalog) : ApiController
{
    [HttpGet("cities")]
    public async Task<List<CityView>> Cities(CancellationToken ct)
    {
        await catalog.EnsureStudent(UserId, ct);
        return await catalog.Cities(true, ct);
    }

    [HttpGet("stops")]
    public async Task<List<StopView>> Stops(CancellationToken ct)
    {
        await catalog.EnsureStudent(UserId, ct);
        return await catalog.Stops(true, ct);
    }
}

// Registration must work before the user has credentials or a student profile.
[ApiController]
[AllowAnonymous]
[Route("api/v1/catalog/universities")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public sealed class RegistrationUniversitiesController(CatalogService catalog) : ControllerBase
{
    [HttpGet]
    public Task<List<UniversityView>> List(CancellationToken ct) => catalog.Universities(true, ct);
}
