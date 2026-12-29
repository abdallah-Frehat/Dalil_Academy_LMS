using DalilAcademy.Core.Interfaces;
using Microsoft.Extensions.Configuration;

namespace DalilAcademy.Infra.Services;

// بوابة دفع وهمية للتجربة المحلية فقط، تُفعّل من PayPal:UseFakeGateway في بيئة Development
public class DevPaymentGateway(IConfiguration configuration) : IPaymentGateway
{
    public Task<PaymentOrder> CreateOrderAsync(decimal amountUsd, string currency, string referenceId)
    {
        var frontendUrl = (configuration["Frontend:BaseUrl"] ?? "http://localhost:4200").TrimEnd('/');
        var id = $"FAKE-{Guid.NewGuid():N}";
        return Task.FromResult(new PaymentOrder(id, $"{frontendUrl}/checkout/return?token={id}"));
    }

    public Task<bool> CaptureOrderAsync(string paypalOrderId) => Task.FromResult(true);
}
