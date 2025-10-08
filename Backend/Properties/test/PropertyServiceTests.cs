using Properties.src.Application.Services;
using Properties.src.Domain.Repositories;
using MongoDB.Driver;
using System.Threading.Tasks;
using System.Collections.Generic;
using Properties.src.Domain.Entities;
using Properties.src.Application.Dtos;
using System;
using System.Linq;
using Moq;
using MongoDB.Bson;

namespace Properties.Tests
{
    public class PropertyServiceTests
    {
        private readonly Mock<IPropertyRepository> _mockPropertyRepository;
        private readonly PropertyService _propertyService;

        public PropertyServiceTests()
        {
            _mockPropertyRepository = new Mock<IPropertyRepository>();
            _propertyService = new PropertyService(_mockPropertyRepository.Object);
        }

        [Fact]
        public async Task GetAllPropertiesAsync_ShouldReturnAllProperties()
        {
            // Arrange
            var properties = new List<Property>
            {
                new Property {
                    IdProperty = ObjectId.GenerateNewId(),
                    Name = "Casa de playa",
                    Address = "Calle 123",
                    Price = "250000",
                    CodeInternal = "InternalCode123",
                    Year = "2020",
                    IdOwner = ObjectId.GenerateNewId(),
                    Owner = new List<Owner> {
                        new Owner {
                            IdOwner = ObjectId.GenerateNewId(),
                            Name = "Juan Perez",
                            Address = "Some Address",
                            Photo = "photo.jpg",
                            Birthday = "1990-01-01",
                            CreatedAt = DateTime.UtcNow,
                            UpdatedAt = DateTime.UtcNow
                        }
                    },
                    Images = new List<PropertyImage> {
                        new PropertyImage { IdPropertyImage = ObjectId.GenerateNewId(), Url = "http://example.com/img.png", Enabled = true }
                    },
                    Traces = new List<PropertyTrace> {
                        new PropertyTrace {
                            IdPropertyTrace = ObjectId.GenerateNewId(),
                            DateSale = DateTime.UtcNow.ToString("o"),
                            Name = "Venta",
                            Value = "250000",
                            Tax = "25000",
                            IdProperty = ObjectId.GenerateNewId(),
                            CreatedAt = DateTime.UtcNow,
                            UpdatedAt = DateTime.UtcNow
                        }
                    }
                }
            };
            _mockPropertyRepository.Setup(repo => repo.GetAllAsync()).ReturnsAsync(properties);

            // Act
            var result = await _propertyService.GetAllPropertiesAsync();

            // Assert
            Assert.NotNull(result);
            Assert.Single(result);
            var propertyDto = result.First();
            Assert.Equal("Casa de playa", propertyDto.Name);
            Assert.NotNull(propertyDto.Images);
            Assert.Single(propertyDto.Images);
            Assert.Equal("http://example.com/img.png", propertyDto.Images[0].Url);
        }

        [Fact]
        public async Task CreatePropertyAsync_ShouldCreateProperty()
        {
            // Arrange
            var createDto = new CreatePropertyDto
            {
                CodeInternal = "123",
                Name = "Apartamento",
                Address = "Avenida Siempre Viva 742",
                Price = "150000",
                Year = "2021",
                Owner = new CreateOwnerDto { Name = "Pedro Pascal", Address = "Calle Falsa 123", Photo = "http://example.com/photo.jpg", Birthday = new DateTime(1975, 4, 2).ToString("o") },
                Image = new CreatePropertyImageDto { Url = "http://example.com/image.jpg" },
                Trace = new CreatePropertyTraceDto { DateSale = DateTime.UtcNow.ToString("o"), Name = "Venta inicial", Value = "150000", Tax = "15000" }
            };

            _mockPropertyRepository.Setup(repo => repo.CreateAsync(It.IsAny<Property>(), It.IsAny<Owner>(), It.IsAny<PropertyImage>(), It.IsAny<PropertyTrace>()))
                .Returns(Task.CompletedTask);

            // Act
            await _propertyService.CreatePropertyAsync(createDto);

            // Assert
            _mockPropertyRepository.Verify(repo => repo.CreateAsync(It.IsAny<Property>(), It.IsAny<Owner>(), It.IsAny<PropertyImage>(), It.IsAny<PropertyTrace>()), Times.Once);
        }

        [Fact]
        public async Task CreatePropertyAsync_ShouldThrowException_WhenRepositoryFails()
        {
            // Arrange
            var createDto = new CreatePropertyDto
            {
                CodeInternal = "123",
                Name = "Apartamento",
                Address = "Avenida Siempre Viva 742",
                Price = "150000",
                Year = "2021",
                Owner = new CreateOwnerDto { Name = "Pedro Pascal", Address = "Calle Falsa 123", Photo = "http://example.com/photo.jpg", Birthday = new DateTime(1975, 4, 2).ToString("o") },
                Image = new CreatePropertyImageDto { Url = "http://example.com/image.jpg" },
                Trace = new CreatePropertyTraceDto { DateSale = DateTime.UtcNow.ToString("o"), Name = "Venta inicial", Value = "150000", Tax = "15000" }
            };

            _mockPropertyRepository.Setup(repo => repo.CreateAsync(It.IsAny<Property>(), It.IsAny<Owner>(), It.IsAny<PropertyImage>(), It.IsAny<PropertyTrace>()))
                .ThrowsAsync(new Exception("Database failure"));

            // Act & Assert
            var exception = await Assert.ThrowsAsync<Exception>(() => _propertyService.CreatePropertyAsync(createDto));
            Assert.Equal("Database failure", exception.Message);
        }

        [Fact]
        public async Task GetAllPropertiesAsync_ShouldReturnEmptyList_WhenNoPropertiesExist()
        {
            // Arrange
            _mockPropertyRepository.Setup(repo => repo.GetAllAsync()).ReturnsAsync(new List<Property>());

            // Act
            var result = await _propertyService.GetAllPropertiesAsync();

            // Assert
            Assert.NotNull(result);
            Assert.Empty(result);
        }

        [Fact]
        public async Task GetAllPropertiesAsync_ShouldThrowException_WhenRepositoryFails()
        {
            // Arrange
            _mockPropertyRepository.Setup(repo => repo.GetAllAsync()).ThrowsAsync(new Exception("Database connection failed"));

            // Act & Assert
            var exception = await Assert.ThrowsAsync<Exception>(() => _propertyService.GetAllPropertiesAsync());
            Assert.Equal("Database connection failed", exception.Message);
        }
    }
}
