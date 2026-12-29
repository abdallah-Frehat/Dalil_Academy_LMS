using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Entities;
using DalilAcademy.Core.Enums;
using DalilAcademy.Core.Exceptions;
using DalilAcademy.Core.Interfaces;
using DalilAcademy.Core.Service;
using DalilAcademy.Infra.Data;
using Microsoft.EntityFrameworkCore;

namespace DalilAcademy.Infra.Service;

public class PaymentService(
    IPaymentGateway paymentGateway,
    IPaymentRepository paymentRepository,
    AppDbContext db) : IPaymentService
{
    // كل الأسعار بالدولار. العملة لا تأتي من المستخدم حتى لا يتلاعب بالسعر
    private const string Currency = "USD";

    public async Task<CreateOrderResponseDto> CreateOrderAsync(int userId, CreateOrderRequestDto request)
    {
        var course = await db.Courses.FindAsync(request.CourseId)
            ?? throw new NotFoundException("Course not found.");
        var student = await GetStudentAsync(userId);

        var alreadyEnrolled = await db.Enrollments.AnyAsync(e =>
            e.StudentId == student.Id && e.CourseId == course.Id &&
            (e.Status == EnrollmentStatus.Active || e.Status == EnrollmentStatus.Completed));
        if (alreadyEnrolled)
        {
            throw new ConflictException("You are already enrolled in this course.");
        }

        // الكورس المجاني لا يحتاج PayPal
        if (course.Price == 0)
        {
            await ActivateEnrollmentAsync(student.Id, course.Id);
            await db.SaveChangesAsync();
            return new CreateOrderResponseDto(string.Empty, course.Id, 0, Currency, "Enrolled successfully", null);
        }

        var referenceId = $"COURSE{course.Id}USER{userId}-{Guid.NewGuid().ToString()[..8]}";
        var order = await paymentGateway.CreateOrderAsync(course.Price, Currency, referenceId);

        await paymentRepository.AddAsync(new Payment
        {
            UserId = userId,
            CourseId = course.Id,
            AmountUsd = course.Price,
            Currency = Currency,
            PayPalOrderId = order.Id,
            Status = "Pending"
        });

        return new CreateOrderResponseDto(order.Id, course.Id, course.Price, Currency,
            "PayPal order created successfully", order.ApprovalUrl);
    }

    public async Task<bool> CaptureOrderAsync(int userId, CaptureOrderRequestDto request)
    {
        var payment = await paymentRepository.GetByTransactionIdAsync(request.PaypalOrderId);
        if (payment == null || payment.UserId != userId)
        {
            throw new NotFoundException("Payment record not found.");
        }

        // إعادة تحميل صفحة الرجوع من PayPal لا تعيد الخصم
        if (payment.Status == "Completed")
        {
            return true;
        }

        var student = await GetStudentAsync(userId);

        if (!await paymentGateway.CaptureOrderAsync(payment.PayPalOrderId))
        {
            payment.Status = "Failed";
            await paymentRepository.UpdateAsync(payment);
            return false;
        }

        // الكورس يؤخذ من الدفعة المحفوظة وليس من الطلب
        payment.Status = "Completed";
        payment.Enrollment = await ActivateEnrollmentAsync(student.Id, payment.CourseId);
        await db.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<PaymentResponseDto>> GetPaymentsByEnrollmentIdAsync(int enrollmentId)
    {
        var enrollment = await db.Enrollments
            .Include(e => e.Student)
            .FirstOrDefaultAsync(e => e.Id == enrollmentId)
            ?? throw new NotFoundException("Enrollment not found.");

        return await db.Payments
            .Where(p => p.UserId == enrollment.Student.UserId && p.CourseId == enrollment.CourseId)
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new PaymentResponseDto(p.Id, p.CourseId, p.AmountUsd,
                p.PayPalOrderId, p.Status, p.CreatedAt))
            .ToListAsync();
    }

    private async Task<Student> GetStudentAsync(int userId)
    {
        return await db.Students.FirstOrDefaultAsync(s => s.UserId == userId)
            ?? throw new ConflictException("Only student accounts can enroll in courses.");
    }

    private async Task<Enrollment> ActivateEnrollmentAsync(int studentId, int courseId)
    {
        var enrollment = await db.Enrollments
            .FirstOrDefaultAsync(e => e.StudentId == studentId && e.CourseId == courseId);
        if (enrollment == null)
        {
            enrollment = new Enrollment { StudentId = studentId, CourseId = courseId };
            db.Enrollments.Add(enrollment);
        }

        enrollment.Status = EnrollmentStatus.Active;
        enrollment.EnrolledAt = DateTime.UtcNow;
        return enrollment;
    }
}
