namespace DalilAcademy.Core.Entities
{
    public class Course
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public decimal Price { get; set; }
        public string? ImageUrl { get; set; }
        public string? Category { get; set; } // FS, QA, Data
        public string? Description { get; set; }
        public int InstructorId { get; set; }
        public Instructor ? Instructor { get; set; }
        public List<Enrollment> Enrollments { get; set; } = [];
    }
}
