using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Properties.src.Domain.Entities
{
    /// <summary>
    /// Entity representing an image associated with a property in the database.
    /// </summary>
    public class PropertyImage
    {
        [BsonId]
        [BsonElement("_id")]
        public ObjectId IdPropertyImage { get; set; }

        [BsonRepresentation(BsonType.ObjectId)]
        public ObjectId IdProperty { get; set; }

        public required string Url { get; set; }

        public bool Enabled { get; set; }

        public DateTime CreatedAt { get; set; }

        public DateTime UpdatedAt { get; set; }
    }
}