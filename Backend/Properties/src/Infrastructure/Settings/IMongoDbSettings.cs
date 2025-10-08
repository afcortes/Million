namespace Properties.src.Infrastructure.Settings
{
    /// <summary>
    /// Interface for MongoDB configuration settings.
    /// </summary>
    public interface IMongoDbSettings
    {
        string ConnectionString { get; set; }
        string Database { get; set; }
    }
}
