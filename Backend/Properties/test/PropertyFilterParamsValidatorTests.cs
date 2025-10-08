using Xunit;
using Properties.src.Application.Dtos;
using Properties.src.Application.Validators;
using FluentValidation;
using FluentValidation.Results;

public class PropertyFilterParamsValidatorTests
{
    private readonly PropertyFilterParamsValidator _validator = new PropertyFilterParamsValidator();

    [Theory]
    [InlineData("100", "200", true)] // valid min < max
    [InlineData("-100", "200", false)] // invalid min negative
    [InlineData("abc", "200", false)] // invalid min non-numeric
    [InlineData("100", "-200", false)] // invalid max negative
    [InlineData("100", "xyz", false)] // invalid max non-numeric
    [InlineData("200", "100", false)] // min > max
    [InlineData(null, null, true)] // both empty
    [InlineData("100", null, true)] // only min
    [InlineData(null, "200", true)] // only max
    public void MinMaxPrice_Validation(string min, string max, bool isValid)
    {
        var model = new PropertyFilterParams { MinPrice = min, MaxPrice = max };
        ValidationResult result = _validator.Validate(model);
        Assert.Equal(isValid, result.IsValid);
    }

    [Fact]
    public void NameAndAddress_NoValidationErrors()
    {
        var model = new PropertyFilterParams { Name = "Test", Address = "Street" };
        ValidationResult result = _validator.Validate(model);
        Assert.True(result.IsValid);
    }
}
