using Masar.Application;
using Microsoft.AspNetCore.Authorization;
using Microsoft.OpenApi;

namespace Masar.Api;

internal static class ApiConfiguration
{
    internal static void AddApiDocumentation(this IServiceCollection services)
    {
        services.AddOpenApi(options =>
        {
            options.AddDocumentTransformer((document, _, _) =>
            {
                document.Components ??= new();
                document.Components.SecuritySchemes ??= new Dictionary<string, IOpenApiSecurityScheme>();
                document.Components.SecuritySchemes["Bearer"] = new OpenApiSecurityScheme
                {
                    Type = SecuritySchemeType.Http, Scheme = "bearer", BearerFormat = "JWT"
                };
                return Task.CompletedTask;
            });
            options.AddOperationTransformer((operation, context, _) =>
            {
                var metadata = context.Description.ActionDescriptor.EndpointMetadata;
                if (metadata.OfType<IAuthorizeData>().Any())
                {
                    operation.Security = [new OpenApiSecurityRequirement
                    {
                        [new OpenApiSecuritySchemeReference("Bearer", context.Document)] = []
                    }];
                }
                return Task.CompletedTask;
            });
        });
    }

    internal static async Task HandleRuleErrors(HttpContext context, RequestDelegate next)
    {
        try
        {
            await next(context);
        }
        catch (RuleException ex)
        {
            var status = ex.Kind switch
            {
                ErrorKind.Invalid => 400,
                ErrorKind.Forbidden => 403,
                ErrorKind.Missing => 404,
                ErrorKind.Declined => 402,
                ErrorKind.Unavailable => 503,
                _ => 409
            };
            await Results.Problem(title: ex.Message, statusCode: status).ExecuteAsync(context);
        }
    }
}
