namespace Properties.src.Application.Dtos
{
    /// <summary>
    /// Parameters for filtering property search requests.
    /// </summary>
    public class PropertyFilterParams
    {
        public string? MinPrice { get; set; }
        public string? MaxPrice { get; set; }
        public string? Name { get; set; }
        public string? Address { get; set; }
    }
}
