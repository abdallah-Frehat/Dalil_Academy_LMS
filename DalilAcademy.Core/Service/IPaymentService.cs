using DalilAcademy.Core.DTOs;

namespace DalilAcademy.Core.Service;

public interface IPaymentService
{
    Task<CreateOrderResponseDto> CreateOrderAsync(
        int userId,
        CreateOrderRequestDto request);

    Task<bool> CaptureOrderAsync(
        int userId,
        CaptureOrderRequestDto request);
    Task<IEnumerable<PaymentResponseDto>> GetPaymentsByEnrollmentIdAsync(int enrollmentId);
}