using MongoDB.Bson;
using MongoDB.Driver;
using Properties.src.Domain.Entities;
using Properties.src.Domain.Repositories;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Properties.src.Infrastructure.Repositories
{
    public class PropertyRepository : IPropertyRepository
    {
        private readonly IMongoCollection<Property> _properties;
        private readonly IMongoCollection<Owner> _owners;
        private readonly IMongoCollection<PropertyImage> _propertyImages;
        private readonly IMongoCollection<PropertyTrace> _propertyTraces;

        public PropertyRepository(IMongoDatabase database)
        {
            _properties = database.GetCollection<Property>("Properties");
            _owners = database.GetCollection<Owner>("Owners");
            _propertyImages = database.GetCollection<PropertyImage>("PropertyImages");
            _propertyTraces = database.GetCollection<PropertyTrace>("PropertyTraces");
        }

        /// <summary>
        /// Retrieves all properties from the database, including related owners, images, and traces.
        /// </summary>
        /// <returns>Enumerable list of Property entities.</returns>
        public async Task<IEnumerable<Property>> GetAllAsync()
        {
            return await _properties.Aggregate()
                .Lookup(
                    foreignCollectionName: "Owners",
                    localField: "IdOwner",
                    foreignField: "_id",
                    @as: "Owner"
                )
                .Lookup(
                    foreignCollectionName: "PropertyImages",
                    localField: "_id",
                    foreignField: "IdProperty",
                    @as: "Images"
                )
                .Lookup(
                    foreignCollectionName: "PropertyTraces",
                    localField: "_id",
                    foreignField: "IdProperty",
                    @as: "Traces"
                )
                .As<Property>()
                .ToListAsync();
        }

        /// <summary>
        /// Creates a new property, owner, image, and trace in the database.
        /// </summary>
        /// <param name="property">Property entity to create.</param>
        /// <param name="owner">Owner entity to create.</param>
        /// <param name="image">PropertyImage entity to create.</param>
        /// <param name="trace">PropertyTrace entity to create.</param>
        public async Task CreateAsync(Property property, Owner owner, PropertyImage image, PropertyTrace trace)
        {
            await _owners.InsertOneAsync(owner);

            property.IdOwner = owner.IdOwner;
            await _properties.InsertOneAsync(property);

            image.IdProperty = property.IdProperty;
            await _propertyImages.InsertOneAsync(image);

            trace.IdProperty = property.IdProperty;
            await _propertyTraces.InsertOneAsync(trace);
        }

        /// <summary>
        /// Retrieves a property by its ID, including related owner, images, and traces.
        /// </summary>
        /// <param name="id">Property ID</param>
        /// <returns>Property entity or null if not found.</returns>
        public async Task<Property?> GetByIdAsync(string id)
        {
            if (!ObjectId.TryParse(id, out var objectId))
            {
                return null;
            }

            var filter = Builders<Property>.Filter.Eq("_id", objectId);

            return await _properties.Aggregate()
                .Match(filter)
                .Lookup(
                    foreignCollectionName: "Owners",
                    localField: "IdOwner",
                    foreignField: "_id",
                    @as: "Owner"
                )
                .Lookup(
                    foreignCollectionName: "PropertyImages",
                    localField: "_id",
                    foreignField: "IdProperty",
                    @as: "Images"
                )
                .Lookup(
                    foreignCollectionName: "PropertyTraces",
                    localField: "_id",
                    foreignField: "IdProperty",
                    @as: "Traces"
                )
                .As<Property>()
                .FirstOrDefaultAsync();
        }
    }
}
