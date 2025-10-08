using FluentValidation;
using Properties.src.Application.Dtos;

namespace Properties.src.Application.Validators
{
    /// <summary>
    /// Validator for CreatePropertyDto, enforces required fields and validates nested DTOs.
    /// </summary>
    public class CreatePropertyDtoValidator : AbstractValidator<CreatePropertyDto>
    {
        public CreatePropertyDtoValidator()
        {
            RuleFor(x => x.Name).NotEmpty().WithMessage("Name is required.");
            RuleFor(x => x.Address).NotEmpty().WithMessage("Address is required.");
            RuleFor(x => x.Price).NotEmpty().WithMessage("Price is required.")
                .Must(BeAValidNumber).WithMessage("Price must be a valid number.");
            RuleFor(x => x.Year).NotEmpty().WithMessage("Year is required.")
                .Must(BeAValidNumber).WithMessage("Year must be a valid number.");
            RuleFor(x => x.CodeInternal).NotEmpty().WithMessage("Internal Code is required.");
            RuleFor(x => x.Owner).NotNull().WithMessage("Owner information is required.").SetValidator(new CreateOwnerDtoValidator());
            RuleFor(x => x.Image).NotNull().WithMessage("Image information is required.").SetValidator(new CreatePropertyImageDtoValidator());
            RuleFor(x => x.Trace).NotNull().WithMessage("Trace information is required.").SetValidator(new CreatePropertyTraceDtoValidator());
        }

        private bool BeAValidNumber(string value)
        {
            return decimal.TryParse(value, out _);
        }
    }
}
