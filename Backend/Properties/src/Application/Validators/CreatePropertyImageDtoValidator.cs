using FluentValidation;
using Properties.src.Application.Dtos;

namespace Properties.src.Application.Validators
{
    /// <summary>
    /// Validator for CreatePropertyImageDto, enforces required image URL.
    /// </summary>
    public class CreatePropertyImageDtoValidator : AbstractValidator<CreatePropertyImageDto>
    {
        public CreatePropertyImageDtoValidator()
        {
            RuleFor(x => x.Url).NotEmpty().WithMessage("Image URL is required.");
        }
    }
}
