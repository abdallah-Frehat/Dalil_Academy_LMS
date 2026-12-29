using System;
using System.Collections.Generic;
using System.Text;

namespace DalilAcademy.Core.DTOs
{
    public record CreateEnrollmentDTO(int StudentId, int CourseId);
    public record UpdateEnrollmentDTO(int StudentId, int CourseId);
    public record MyEnrollmentDTO(int Id, int CourseId, string CourseTitle, string InstructorName,
        string? ImageUrl, string? Category, decimal Price, string Status, DateTime EnrolledAt);
    public record EnrollmentResponseDTO(int Id, int StudentId, int CourseId, DateTime EnrolledAt);
    
}
