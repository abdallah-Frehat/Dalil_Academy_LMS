using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace DalilAcademy.Core.Mappings
{
    public static class CourseMapping
    {
        public static CourseResponseDTO ToDTO(this Course course)
        {
            return new CourseResponseDTO
                (course.Id, course.Title,course.Price, course.Instructor?.FullName ?? string.Empty, course.ImageUrl,
                course.Category, course.Description);
        }
        public static Course ToEntity(this CreateCourseDTO createCourseDTO)
        {
            return new Course
            {
                Title = createCourseDTO.Title,
                Price = createCourseDTO.Price,
                InstructorId = createCourseDTO.InstructorId,
                ImageUrl = createCourseDTO.ImageUrl,
                Category = createCourseDTO.Category,
                Description = createCourseDTO.Description
            };
        }
        public static void UpdateEntity(this Course course, UpdateCourseDTO updateCourseDTO)
        {
            course.Title = updateCourseDTO.Title;
            course.Price = updateCourseDTO.Price;
        }
    }
}
