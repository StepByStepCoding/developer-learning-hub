using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CoursesController(CourseService courseService) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll([FromQuery] int? categoryId, [FromQuery] string? difficulty) =>
        Ok(courseService.GetAll(categoryId, difficulty));

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var course = courseService.GetById(id);
        return course is null ? NotFound() : Ok(course);
    }

    [HttpGet("{courseId}/lessons/{lessonId}")]
    public IActionResult GetLesson(int courseId, int lessonId)
    {
        var lesson = courseService.GetLesson(courseId, lessonId);
        return lesson is null ? NotFound() : Ok(lesson);
    }
}
