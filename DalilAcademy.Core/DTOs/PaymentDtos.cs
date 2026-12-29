namespace DalilAcademy.Core.DTOs;

public record CreateOrderRequestDto(
    int CourseId
);

public record CreateOrderResponseDto(string PaypalOrderId, int CourseId, 
    decimal Amount, string Currency, string Message, string? ApprovalUrl);

public record CaptureOrderRequestDto(
    string PaypalOrderId
);
public record PaymentResponseDto(
    int Id,
    int CourseId,
    decimal AmountUsd,
    string PayPalOrderId,
    string Status,
    DateTime CreatedAt
);