using Xunit;
using FluentValidation.TestHelper;
using Properties.src.Application.Dtos;
using Properties.src.Application.Validators;

namespace Properties.Tests
{
    public class CreateOwnerDtoValidatorTests
    {
        private readonly CreateOwnerDtoValidator _validator;

        public CreateOwnerDtoValidatorTests()
        {
            _validator = new CreateOwnerDtoValidator();
        }

        private CreateOwnerDto GetValidDto()
        {
            return new CreateOwnerDto
            {
                Name = "Valid Owner Name",
                Address = "Valid Owner Address",
                Photo = "valid_photo.jpg",
                Birthday = "1990-01-15"
            };
        }

        [Fact]
        public void Should_not_have_errors_when_dto_is_valid()
        {
            var model = GetValidDto();
            var result = _validator.TestValidate(model);
            result.ShouldNotHaveAnyValidationErrors();
        }

        [Fact]
        public void Should_have_error_when_Name_is_null()
        {
            var model = GetValidDto();
            model.Name = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Name);
        }

        [Fact]
        public void Should_have_error_when_Address_is_null()
        {
            var model = GetValidDto();
            model.Address = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Address);
        }

        [Fact]
        public void Should_have_error_when_Photo_is_null()
        {
            var model = GetValidDto();
            model.Photo = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Photo);
        }

        [Fact]
        public void Should_have_error_when_Birthday_is_null()
        {
            var model = GetValidDto();
            model.Birthday = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Birthday);
        }
    }
}
