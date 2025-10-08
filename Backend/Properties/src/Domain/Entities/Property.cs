using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Properties.src.Domain.Entities
{
    /// <summary>
    /// Entity representing a property in the database, including owner, images, and traces.
    /// </summary>
    public class Property
    {
        [BsonId]
        [BsonElement("_id")]
        public ObjectId IdProperty { get; set; }

        [BsonElement("Name")]
        public required string Name { get; set; }

        public required string Address { get; set; }

        public required string Price { get; set; }

        public required string CodeInternal { get; set; }

        public required string Year { get; set; }

        [BsonRepresentation(BsonType.ObjectId)]
        public ObjectId IdOwner { get; set; }

        [BsonIgnoreIfNull]
        public List<Owner> Owner { get; set; } = new();

        [BsonIgnoreIfNull]
        public List<PropertyImage> Images { get; set; } = new();

        [BsonIgnoreIfNull]
        public List<PropertyTrace> Traces { get; set; } = new();

        public DateTime CreatedAt { get; set; }

        public DateTime UpdatedAt { get; set; }
    }
}
