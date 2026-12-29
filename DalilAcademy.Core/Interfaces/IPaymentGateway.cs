namespace DalilAcademy.Core.Interfaces;

public record PaymentOrder(string Id, string ApprovalUrl);

public interface IPaymentGateway
{
    Task<PaymentOrder> CreateOrderAsync(decimal amountUsd, string currency, string referenceId);
    Task<bool> CaptureOrderAsync(string paypalOrderId);
}
