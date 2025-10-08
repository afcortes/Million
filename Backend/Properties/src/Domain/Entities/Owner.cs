using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Properties.src.Domain.Entities
{
    /// <summary>
    /// Entity representing a property owner in the database.
    /// </summary>
    public class Owner
    {
        [BsonId]
        [BsonElement("_id")]
        public ObjectId IdOwner { get; set; }

        public required string Name { get; set; }

        public required string Address { get; set; }

        public required string Photo { get; set; }

        public required string Birthday { get; set; }

        public required DateTime CreatedAt { get; set; }

        public required DateTime UpdatedAt { get; set; }
    }
}