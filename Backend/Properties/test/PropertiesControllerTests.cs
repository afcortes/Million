using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Testing;
using Properties.src.Application.Dtos;
using Xunit;
using Moq;
using Properties.src.Domain.Repositories;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using System.Linq;
using Properties.src.Domain.Entities;

namespace Properties.Tests
{
    public class PropertiesControllerTests : IClassFixture<WebApplicationFactory<Program>>
    {
        private readonly WebApplicationFactory<Program> _factory;
        private readonly Mock<IPropertyRepository> _mockPropertyRepository;

        public PropertiesControllerTests(WebApplicationFactory<Program> factory)
        {
            _mockPropertyRepository = new Mock<IPropertyRepository>();
            _factory = factory.WithWebHostBuilder(builder =>
            {
                builder.ConfigureServices(services =>
                {
                    var descriptor = services.SingleOrDefault(d => d.ServiceType == typeof(IPropertyRepository));
                    if (descriptor != null)
                    {
                        services.Remove(descriptor);
                    }
                    services.AddScoped<IPropertyRepository>(_ => _mockPropertyRepository.Object);
                });
            });
        }

        [Fact]
        public async Task Get_ReturnsOkResult_WithListOfProperties()
        {
            _mockPropertyRepository.Setup(repo => repo.GetAllAsync()).ReturnsAsync(new List<Property>());
            var client = _factory.CreateClient();

            var response = await client.GetAsync("/api/properties");

            response.EnsureSuccessStatusCode();
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            var json = await response.Content.ReadAsStringAsync();
            var properties = JsonSerializer.Deserialize<List<PropertyListDto>>(json, new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
            Assert.NotNull(properties);
        }

        [Fact]
        public async Task Post_WithValidModel_ReturnsCreated()
        {
            _mockPropertyRepository.Setup(repo => repo.CreateAsync(It.IsAny<Property>(), It.IsAny<Owner>(), It.IsAny<PropertyImage>(), It.IsAny<PropertyTrace>()))
                .Returns(Task.CompletedTask);

            var client = _factory.CreateClient();
            var createDto = new CreatePropertyDto
            {
                CodeInternal = "456",
                Name = "Casa Moderna",
                Address = "Calle Falsa 456",
                Price = "300000",
                Year = "2022",
                Owner = new CreateOwnerDto { Name = "Ana Lopez", Address = "Avenida Real 123", Photo = "http://example.com/ana.jpg", Birthday = new System.DateTime(1985, 5, 10).ToString("o") },
                Image = new CreatePropertyImageDto { Url = "http://example.com/moderna.jpg" },
                Trace = new CreatePropertyTraceDto { DateSale = System.DateTime.UtcNow.ToString("o"), Name = "Venta", Value = "300000", Tax = "30000" }
            };
            var content = new StringContent(JsonSerializer.Serialize(createDto), Encoding.UTF8, "application/json");

            var response = await client.PostAsync("/api/properties", content);

            Assert.Equal(HttpStatusCode.Created, response.StatusCode);
            _mockPropertyRepository.Verify(repo => repo.CreateAsync(It.IsAny<Property>(), It.IsAny<Owner>(), It.IsAny<PropertyImage>(), It.IsAny<PropertyTrace>()), Times.Once);
        }
    }
}
