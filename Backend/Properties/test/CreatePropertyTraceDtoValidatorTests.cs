using FluentValidation.TestHelper;
using Properties.src.Application.Dtos;
using Properties.src.Application.Validators;
using Xunit;
using System;

namespace Properties.Tests
{
    public class CreatePropertyTraceDtoValidatorTests
    {
        private readonly CreatePropertyTraceDtoValidator _validator;

        public CreatePropertyTraceDtoValidatorTests()
        {
            _validator = new CreatePropertyTraceDtoValidator();
        }

        private CreatePropertyTraceDto GetValidDto()
        {
            return new CreatePropertyTraceDto
            {
                DateSale = DateTime.Now.ToString(),
                Name = "Test Trace",
                Value = "100000",
                Tax = "10000"
            };
        }

        [Fact]
        public void Should_not_have_error_when_all_properties_are_valid()
        {
            var model = GetValidDto();
            var result = _validator.TestValidate(model);
            result.ShouldNotHaveAnyValidationErrors();
        }

        [Fact]
        public void Should_have_error_when_DateSale_is_null()
        {
            var model = GetValidDto();
            model.DateSale = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.DateSale);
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
        public void Should_have_error_when_Value_is_null()
        {
            var model = GetValidDto();
            model.Value = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Value);
        }

        [Fact]
        public void Should_have_error_when_Value_is_not_a_number()
        {
            var model = GetValidDto();
            model.Value = "not-a-number";
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Value);
        }

        [Fact]
        public void Should_have_error_when_Tax_is_null()
        {
            var model = GetValidDto();
            model.Tax = null!;
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Tax);
        }

        [Fact]
        public void Should_have_error_when_Tax_is_not_a_number()
        {
            var model = GetValidDto();
            model.Tax = "not-a-number";
            var result = _validator.TestValidate(model);
            result.ShouldHaveValidationErrorFor(x => x.Tax);
        }
    }
}
