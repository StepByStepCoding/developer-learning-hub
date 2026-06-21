using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController(CourseService courseService) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(courseService.GetCategories());
}
