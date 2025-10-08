using Properties.src.Application.Dtos;
using System;
using Properties.src.Domain.Repositories;
using Properties.src.Domain.Entities;
using MongoDB.Driver;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Properties.src.Application.Services
{
    public class PropertyService
    {
        private readonly IPropertyRepository _propertyRepository;



        /// <summary>
        /// Retrieves a property by its ID.
        /// </summary>
        /// <param name="id">The property ID.</param>
        /// <returns>Property details DTO or null if not found.</returns>
        public async Task<PropertyListDto?> GetPropertyByIdAsync(string id)
        {
            var propertiesWithDetails = await _propertyRepository.GetAllAsync();
            var property = propertiesWithDetails.FirstOrDefault(p => p.IdProperty.ToString() == id);
            if (property == null) return null;
            return new PropertyListDto
            {
                Id = property.IdProperty.ToString(),
                Name = property.Name,
                Address = property.Address,
                Price = property.Price,
                Year = property.Year,
                Images = property.Images?.Select(i => new PropertyImageDto
                {
                    Id = i.IdPropertyImage.ToString(),
                    Url = i.Url,
                    Enabled = i.Enabled
                }).ToList() ?? new List<PropertyImageDto>(),
                Owner = property.Owner?.Select(o => new OwnerDto
                {
                    Id = o.IdOwner.ToString(),
                    Name = o.Name,
                    Address = o.Address,
                    Photo = o.Photo,
                    Birthday = o.Birthday
                }).FirstOrDefault(),
                Traces = property.Traces?.Select(t => new PropertyTraceDto
                {
                    Id = t.IdPropertyTrace.ToString(),
                    DateSale = t.DateSale,
                    Name = t.Name,
                    Value = t.Value,
                    Tax = t.Tax
                }).ToList() ?? new List<PropertyTraceDto>()
            };
        }

        public PropertyService(IPropertyRepository propertyRepository)
        {
            _propertyRepository = propertyRepository;
        }

        /// <summary>
        /// Retrieves all properties with optional filters for name, address, and price range.
        /// </summary>
        /// <param name="name">Filter by property name (optional)</param>
        /// <param name="address">Filter by property address (optional)</param>
        /// <param name="minPrice">Minimum price (optional)</param>
        /// <param name="maxPrice">Maximum price (optional)</param>
        /// <returns>Enumerable list of PropertyListDto objects.</returns>
        public async Task<IEnumerable<PropertyListDto>> GetAllPropertiesAsync(string? name = null, string? address = null, decimal? minPrice = null, decimal? maxPrice = null)
        {
            var propertiesWithDetails = await _propertyRepository.GetAllAsync();

            var filtered = propertiesWithDetails.Where(p =>
                (string.IsNullOrEmpty(name) || p.Name.Contains(name, StringComparison.OrdinalIgnoreCase)) &&
                (string.IsNullOrEmpty(address) || p.Address.Contains(address, StringComparison.OrdinalIgnoreCase)) &&
                (minPrice == null || decimal.TryParse(p.Price, out var price) && price >= minPrice) &&
                (maxPrice == null || decimal.TryParse(p.Price, out var price2) && price2 <= maxPrice)
            );

            return filtered.Select(p => new PropertyListDto
            {
                Id = p.IdProperty.ToString(),
                Name = p.Name,
                Address = p.Address,
                Price = p.Price,
                Year = p.Year,
                Images = p.Images?.Select(i => new PropertyImageDto
                {
                    Id = i.IdPropertyImage.ToString(),
                    Url = i.Url,
                    Enabled = i.Enabled
                }).ToList() ?? new List<PropertyImageDto>()
            });
        }

        /// <summary>
        /// Creates a new property, owner, image, and trace from the provided DTO.
        /// </summary>
        /// <param name="dto">Data transfer object containing property data for creation.</param>
        public async Task CreatePropertyAsync(CreatePropertyDto dto)
        {
            var owner = new Owner
            {
                Name = dto.Owner.Name,
                Address = dto.Owner.Address,
                Photo = dto.Owner.Photo,
                Birthday = dto.Owner.Birthday,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            var property = new Property
            {
                CodeInternal = dto.CodeInternal,
                Name = dto.Name,
                Address = dto.Address,
                Price = dto.Price,
                Year = dto.Year,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                IdOwner = owner.IdOwner
            };

            var images = new PropertyImage
            {
                Url = dto.Image.Url,
                Enabled = true,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                IdProperty = property.IdProperty
            };

            var propertyTrace = new PropertyTrace
            {
                DateSale = dto.Trace.DateSale,
                Name = dto.Trace.Name,
                Value = dto.Trace.Value,
                Tax = dto.Trace.Tax,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                IdProperty = property.IdProperty
            };

            await _propertyRepository.CreateAsync(property, owner, images, propertyTrace);
        }
    }
}
