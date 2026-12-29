using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Enums;
using DalilAcademy.Core.Service;
using DalilAcademy.Infra.Data;
using Microsoft.EntityFrameworkCore;

namespace DalilAcademy.Infra.Service;

public class ReportService(AppDbContext db) : IReportService
{
    public async Task<ReportSummaryDto> GetSummaryAsync()
    {
        var active = db.Enrollments.Where(e =>
            e.Status == EnrollmentStatus.Active || e.Status == EnrollmentStatus.Completed);

        var topCourses = await db.Courses
            .Select(c => new
            {
                c.Id,
                c.Title,
                Count = c.Enrollments.Count(e =>
                    e.Status == EnrollmentStatus.Active || e.Status == EnrollmentStatus.Completed)
            })
            .Where(c => c.Count > 0)
            .OrderByDescending(c => c.Count).ThenBy(c => c.Title)
            .Take(5)
            .Select(c => new TopCourseDto(c.Id, c.Title, c.Count))
            .ToListAsync();

        var recentPayments = await db.Payments
            .OrderByDescending(p => p.CreatedAt)
            .Take(10)
            .Select(p => new RecentPaymentDto(p.Id, p.Course!.Title, p.User!.Email,
                p.AmountUsd, p.Status, p.CreatedAt))
            .ToListAsync();

        return new ReportSummaryDto(
            await db.Courses.CountAsync(),
            await db.Students.CountAsync(),
            await db.Instructors.CountAsync(),
            await active.CountAsync(),
            await db.Payments.Where(p => p.Status == "Completed").SumAsync(p => p.AmountUsd),
            topCourses,
            recentPayments);
    }
}
