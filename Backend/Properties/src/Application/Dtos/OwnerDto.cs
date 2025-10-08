namespace Properties.src.Application.Dtos
{
    /// <summary>
    /// Data transfer object representing a property owner for API responses.
    /// </summary>
    public class OwnerDto
    {
        public required string Id { get; set; }

        public required string Name { get; set; }

        public required string Address { get; set; }

        public required string Photo { get; set; }

        public required string Birthday { get; set; }
    }
}