namespace DalilAcademy.Core.DTOs;

public record CreateContactMessageDto(string Name, string Email, string PhoneNumber, string Subject, string Message);

public record ContactMessageDto(int Id, string Name, string Email, string PhoneNumber,
    string Subject, string Message, DateTime CreatedAt);
