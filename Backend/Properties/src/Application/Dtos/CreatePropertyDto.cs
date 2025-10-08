namespace Properties.src.Application.Dtos
{
    /// <summary>
    /// DTO for creating a new property, including owner, image, and trace information.
    /// </summary>
    public class CreatePropertyDto
    {
        public required string Name { get; set; }
        public required string Address { get; set; }
        public required string Price { get; set; }
        public required string Year { get; set; }
        public required string CodeInternal { get; set; }
        public required CreateOwnerDto Owner { get; set; }
        public required CreatePropertyImageDto Image { get; set; }
        public required CreatePropertyTraceDto Trace { get; set; }
    }

    /// <summary>
    /// DTO for creating a new property owner.
    /// </summary>
    public class CreateOwnerDto
    {
        public required string Name { get; set; }
        public required string Address { get; set; }
        public required string Photo { get; set; }
        public required string Birthday { get; set; }
    }

    /// <summary>
    /// DTO for creating a new property image.
    /// </summary>
    public class CreatePropertyImageDto
    {
        public required string Url { get; set; }
    }

    /// <summary>
    /// DTO for creating a new property transaction trace.
    /// </summary>
    public class CreatePropertyTraceDto
    {
        public required string DateSale { get; set; }
        public required string Name { get; set; }
        public required string Value { get; set; }
        public required string Tax { get; set; }
    }
}
