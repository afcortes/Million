namespace Properties.src.Application.Dtos
{
    /// <summary>
    /// Data transfer object representing a property with all details for API responses.
    /// </summary>
    public class PropertyDto
    {
        public required string Id { get; set; }
        public required string Name { get; set; }
        public required string Address { get; set; }
        public required string Price { get; set; }
        public required string Year { get; set; }
        public OwnerDto? Owner { get; set; }
        public List<PropertyImageDto> Images { get; set; } = new();
        public List<PropertyTraceDto> Traces { get; set; } = new();
    }
}
