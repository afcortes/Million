using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Properties.src.Domain.Entities;

/// <summary>
/// Entity representing a transaction trace for a property in the database.
/// </summary>
public class PropertyTrace
{
    [BsonId]
    [BsonElement("_id")]
    public ObjectId IdPropertyTrace { get; set; }

    public required string DateSale { get; set; }

    public required string Name { get; set; }

    public required string Value { get; set; }

    public required string Tax { get; set; }

    [BsonRepresentation(BsonType.ObjectId)]
    public ObjectId IdProperty { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
}
