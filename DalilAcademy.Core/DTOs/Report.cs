namespace DalilAcademy.Core.DTOs;

public record ReportSummaryDto(
    int TotalCourses,
    int TotalStudents,
    int TotalInstructors,
    int ActiveEnrollments,
    decimal RevenueUsd,
    List<TopCourseDto> TopCourses,
    List<RecentPaymentDto> RecentPayments);

public record TopCourseDto(int CourseId, string Title, int Enrollments);

public record RecentPaymentDto(int Id, string CourseTitle, string StudentEmail,
    decimal AmountUsd, string Status, DateTime CreatedAt);
