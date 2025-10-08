namespace Properties.src.Application.Dtos
{
    /// <summary>
    /// DTO for listing properties with basic details and images.
    /// </summary>
    public class PropertyListDto
    {
    public required string Id { get; set; }
    public required string Name { get; set; }
    public required string Address { get; set; }
    public required string Price { get; set; }
    public required string Year { get; set; }
    public List<PropertyImageDto> Images { get; set; } = new();

    public OwnerDto? Owner { get; set; }
    public List<PropertyTraceDto> Traces { get; set; } = new();
    }
}
