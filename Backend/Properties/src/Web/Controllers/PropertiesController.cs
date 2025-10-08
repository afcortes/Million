using Microsoft.AspNetCore.Mvc;
using Properties.src.Application.Services;
using System.Threading.Tasks;
using Properties.src.Application.Dtos;
using MongoDB.Bson;

namespace Properties.src.Web.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PropertiesController : ControllerBase
    {
        private readonly PropertyService _propertyService;

        public PropertiesController(PropertyService propertyService)
        {
            _propertyService = propertyService;
        }

        /// <summary>
        /// Gets a list of all properties.
        /// </summary>
        /// <returns>List of properties as JSON.</returns>
        [HttpGet]
        public async Task<IActionResult> Get(
            [FromQuery] string? name,
            [FromQuery] string? address,
            [FromQuery] decimal? minPrice,
            [FromQuery] decimal? maxPrice)
        {
            var properties = await _propertyService.GetAllPropertiesAsync(name, address, minPrice, maxPrice);
            return Ok(properties);
        }

        /// <summary>
        /// Gets a single property by its ID.
        /// </summary>
        /// <param name="id">Property ID</param>
        /// <returns>Property details as JSON, or 404 if not found.</returns>
        [HttpGet("{id}")]
        public async Task<IActionResult> Get(string id)
        {
            if (!ObjectId.TryParse(id, out _))
            {
                return BadRequest("Invalid property ID format.");
            }

            var property = await _propertyService.GetPropertyByIdAsync(id);
            if (property == null)
            {
                return NotFound();
            }
            return Ok(property);
        }

        /// <summary>
        /// Creates a new property with the provided details.
        /// </summary>
        /// <param name="createPropertyDto">Property data to create</param>
        /// <returns>201 Created on success, 400 Bad Request on validation error, 500 Internal Server Error on failure.</returns>
        [HttpPost]
        public async Task<IActionResult> Post([FromBody] CreatePropertyDto createPropertyDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                await _propertyService.CreatePropertyAsync(createPropertyDto);
                return StatusCode(201);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
