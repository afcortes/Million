using Xunit;
using FluentValidation.TestHelper;
using Properties.src.Application.Dtos;
using Properties.src.Application.Validators;
using System;

namespace Properties.Tests
{
    public class CreatePropertyDtoValidatorTests
    {
        private readonly CreatePropertyDtoValidator _validator;

        public CreatePropertyDtoValidatorTests()
        {
            _validator = new CreatePropertyDtoValidator();
        }

        private CreatePropertyDto GetValidDto()
        {
            return new CreatePropertyDto
            {
                Name = "Valid Name",
                Address = "Valid Address",
                Price = "100000",
                Year = "2022",
                CodeInternal = "VALID_CODE",
                Owner = new CreateOwnerDto { Name = "Valid Owner", Address = "Owner Address", Photo = "photo.jpg", Birthday = "1990-01-01" },
                Image = new CreatePropertyImageDto { Url = "http://example.com/image.jpg" },
                Trace = new CreatePropertyTraceDto { DateSale = DateTime.UtcNow.ToString("o"), Name = "Initial Sale", Value = "100000", Tax = "10000" }
            };
        }

        [Fact]
        public void Should_not_have_any_errors_when_dto_is_valid()
        {
            var model = GetValidDto();
            var result = _validator.TestValidate(model);
            result.ShouldNotHaveAnyValidationErrors();
        }

        [Theory]
        [InlineData(null)]
        [InlineData("")]
        public void Should_have_error_when_Name_is_null_or_empty(string name)
        {
            var model = GetValidDto();
            model.Name = name!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Name);
        }

        [Theory]
        [InlineData(null)]
        [InlineData("")]
        public void Should_have_error_when_Address_is_null_or_empty(string address)
        {
            var model = GetValidDto();
            model.Address = address!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Address);
        }

        [Theory]
        [InlineData(null)]
        [InlineData("")]
        [InlineData("not-a-number")]
        public void Should_have_error_when_Price_is_invalid(string price)
        {
            var model = GetValidDto();
            model.Price = price!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Price);
        }

        [Theory]
        [InlineData(null)]
        [InlineData("")]
        [InlineData("not-a-number")]
        public void Should_have_error_when_Year_is_invalid(string year)
        {
            var model = GetValidDto();
            model.Year = year!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Year);
        }

        [Theory]
        [InlineData(null)]
        [InlineData("")]
        public void Should_have_error_when_CodeInternal_is_null_or_empty(string code)
        {
            var model = GetValidDto();
            model.CodeInternal = code!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.CodeInternal);
        }

        [Fact]
        public void Should_have_error_when_Owner_is_null()
        {
            var model = GetValidDto();
            model.Owner = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Owner);
        }

        [Fact]
        public void Should_have_error_when_Image_is_null()
        {
            var model = GetValidDto();
            model.Image = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Image);
        }

        [Fact]
        public void Should_have_error_when_Trace_is_null()
        {
            var model = GetValidDto();
            model.Trace = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Trace);
        }
    }
}
