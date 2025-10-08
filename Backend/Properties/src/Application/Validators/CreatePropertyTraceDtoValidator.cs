using FluentValidation;
using Properties.src.Application.Dtos;

namespace Properties.src.Application.Validators
{
    /// <summary>
    /// Validator for CreatePropertyTraceDto, enforces required fields and valid numbers.
    /// </summary>
    public class CreatePropertyTraceDtoValidator : AbstractValidator<CreatePropertyTraceDto>
    {
        public CreatePropertyTraceDtoValidator()
        {
            RuleFor(x => x.DateSale).NotEmpty().WithMessage("Trace Date of Sale is required.");
            RuleFor(x => x.Name).NotEmpty().WithMessage("Trace Name is required.");
            RuleFor(x => x.Value).NotEmpty().WithMessage("Trace Value is required.")
                .Must(BeAValidNumber).WithMessage("Trace Value must be a valid number.");
            RuleFor(x => x.Tax).NotEmpty().WithMessage("Trace Tax is required.")
                .Must(BeAValidNumber).WithMessage("Trace Tax must be a valid number.");
        }

        private bool BeAValidNumber(string value)
        {
            return decimal.TryParse(value, out _);
        }
    }
}
