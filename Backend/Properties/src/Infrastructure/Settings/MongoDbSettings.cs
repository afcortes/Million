namespace Properties.src.Infrastructure.Settings
{
    /// <summary>
    /// Configuration settings for MongoDB connection and database name.
    /// </summary>
    public class MongoDbSettings : IMongoDbSettings
    {
        public required string ConnectionString { get; set; }
        public required string Database { get; set; }
    }
}
