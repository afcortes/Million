using FluentValidation.TestHelper;
using Properties.src.Application.Dtos;
using Properties.src.Application.Validators;
using Xunit;

namespace Properties.Tests
{
    public class CreatePropertyImageDtoValidatorTests
    {
        private readonly CreatePropertyImageDtoValidator _validator;

        public CreatePropertyImageDtoValidatorTests()
        {
            _validator = new CreatePropertyImageDtoValidator();
        }

        [Fact]
        public void Should_have_error_when_Url_is_null()
        {
            var model = new CreatePropertyImageDto { Url = null! };
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Url);
        }

        [Fact]
        public void Should_not_have_error_when_Url_is_specified()
        {
            var model = new CreatePropertyImageDto { Url = "http://example.com/image.jpg" };
            var result = _validator.TestValidate(model);
            result.ShouldNotHaveAnyValidationErrors();
        }
    }
}
