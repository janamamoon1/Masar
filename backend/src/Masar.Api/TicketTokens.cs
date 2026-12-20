using System.Security.Cryptography;
using System.Text;
using Masar.Application;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.WebUtilities;

namespace Masar.Api;

public sealed class TicketTokens(IDataProtectionProvider provider) : ITicketTokens
{
    private readonly IDataProtector protector = provider.CreateProtector("Masar.TicketQr.v1");

    public (string Hash, string Protected) Create()
    {
        var token = WebEncoders.Base64UrlEncode(RandomNumberGenerator.GetBytes(32));
        return (Hash(token), protector.Protect(token));
    }

    public string Reveal(string protectedToken) => protector.Unprotect(protectedToken);

    public string Hash(string token) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));
}
