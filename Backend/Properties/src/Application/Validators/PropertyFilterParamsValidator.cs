using FluentValidation;
using Properties.src.Application.Dtos;

namespace Properties.src.Application.Validators
{
    /// <summary>
    /// Validator for PropertyFilterParams, checks min/max price logic.
    /// </summary>
    public class PropertyFilterParamsValidator : AbstractValidator<PropertyFilterParams>
    {
        public PropertyFilterParamsValidator()
        {
            RuleFor(x => x.MinPrice)
                .Must(BeNullOrValidNumber).WithMessage("MinPrice must be a valid number.")
                .Must(BeNullOrPositive).WithMessage("MinPrice must be positive.");

            RuleFor(x => x.MaxPrice)
                .Must(BeNullOrValidNumber).WithMessage("MaxPrice must be a valid number.")
                .Must(BeNullOrPositive).WithMessage("MaxPrice must be positive.");

            RuleFor(x => x)
                .Must(x =>
                    string.IsNullOrEmpty(x.MinPrice) || string.IsNullOrEmpty(x.MaxPrice) ||
                    (decimal.TryParse(x.MinPrice, out var min) && decimal.TryParse(x.MaxPrice, out var max) && min <= max)
                )
                .WithMessage("MinPrice must be less than or equal to MaxPrice.");
        }

        private bool BeNullOrValidNumber(string? value)
        {
            return string.IsNullOrEmpty(value) || decimal.TryParse(value, out _);
        }

        private bool BeNullOrPositive(string? value)
        {
            if (string.IsNullOrEmpty(value)) return true;
            return decimal.TryParse(value, out var num) && num >= 0;
        }
    }
}
