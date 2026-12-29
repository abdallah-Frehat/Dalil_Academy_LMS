using DalilAcademy.Core.DTOs;
using FluentValidation;

namespace DalilAcademy.Core.Validators
{
    public class CreateCourseDTOValidator : AbstractValidator<CreateCourseDTO>
    {
        public static readonly string[] Categories = ["FS", "QA", "Data"];

        public CreateCourseDTOValidator()
        {
            RuleFor(x => x.Price).GreaterThanOrEqualTo(0)
                .WithMessage("Price must be 0 or more");

            RuleFor(x => x.Title)
                .NotEmpty()
                .MaximumLength(200);

            RuleFor(x => x.InstructorId).GreaterThan(0)
                .WithMessage("InstructorId must be greater than 0");

            RuleFor(x => x.Category).Must(c => c is null || Categories.Contains(c))
                .WithMessage("Category must be FS, QA or Data");
            RuleFor(x => x.Description).MaximumLength(2000);
        }
    }

    public class UpdateCourseDTOValidator : AbstractValidator<UpdateCourseDTO>
    {
        public UpdateCourseDTOValidator()
        {
            RuleFor(x => x.Price).GreaterThanOrEqualTo(0)
                .WithMessage("Price must be 0 or more");
            RuleFor(x => x.Title).NotEmpty().MaximumLength(200);
            RuleFor(x => x.Category).Must(c => c is null || CreateCourseDTOValidator.Categories.Contains(c))
                .WithMessage("Category must be FS, QA or Data");
            RuleFor(x => x.Description).MaximumLength(2000);
        }
    }
}
