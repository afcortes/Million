using Properties.src.Domain.Entities;

namespace Properties.src.Domain.Repositories
{
    public interface IPropertyRepository
    {
        Task<IEnumerable<Property>> GetAllAsync();
        Task CreateAsync(Property property, Owner owner, PropertyImage image, PropertyTrace trace);
        Task<Property?> GetByIdAsync(string id);
    }
}
