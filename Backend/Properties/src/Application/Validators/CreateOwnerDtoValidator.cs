using FluentValidation;
using Properties.src.Application.Dtos;

namespace Properties.src.Application.Validators
{
    /// <summary>
    /// Validator for CreateOwnerDto, enforces required fields for owner creation.
    /// </summary>
    public class CreateOwnerDtoValidator : AbstractValidator<CreateOwnerDto>
    {
        public CreateOwnerDtoValidator()
        {
            RuleFor(x => x.Name).NotEmpty().WithMessage("Owner Name is required.");
            RuleFor(x => x.Address).NotEmpty().WithMessage("Owner Address is required.");
            RuleFor(x => x.Photo).NotEmpty().WithMessage("Owner Photo is required.");
            RuleFor(x => x.Birthday).NotEmpty().WithMessage("Owner Birthday is required.");
        }
    }
}
