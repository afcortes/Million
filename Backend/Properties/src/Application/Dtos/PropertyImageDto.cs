namespace Properties.src.Application.Dtos
{
    /// <summary>
    /// Data transfer object representing an image associated with a property.
    /// </summary>
    public class PropertyImageDto
    {
        public required string Id { get; set; }

        public required string Url { get; set; }
        public bool Enabled { get; set; }

    }
}