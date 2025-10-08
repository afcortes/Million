namespace Properties.src.Application.Dtos
{
    /// <summary>
    /// Data transfer object representing a transaction trace for a property.
    /// </summary>
    public class PropertyTraceDto
    {
        public required string Id { get; set; }

        public required string DateSale { get; set; }

        public required string Name { get; set; }
        
        public required string Value { get; set; }
        
        public required string Tax { get; set; }
    }
}