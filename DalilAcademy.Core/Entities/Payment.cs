namespace DalilAcademy.Core.Entities;

public class Payment
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int CourseId { get; set; }

    public decimal AmountUsd { get; set; }
    public decimal AmountJod { get; set; }
    public string PayPalOrderId { get; set; } = string.Empty;

    public string Currency { get; set; } = "USD";
    public string Status { get; set; } = "Pending";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public User? User { get; set; }
    public Course? Course { get; set; }

    public int? EnrollmentId { get; set; }
    public Enrollment? Enrollment { get; set; }
}