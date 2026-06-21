using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProgressController(ProgressService progressService, CourseService courseService) : ControllerBase
{
    private const string DefaultUser = "guest";

    [HttpGet]
    public IActionResult GetAll() => Ok(progressService.GetAllProgress(DefaultUser));

    [HttpGet("{courseId}")]
    public IActionResult GetByCourse(int courseId) =>
        Ok(progressService.GetProgress(DefaultUser, courseId));

    [HttpPost]
    public IActionResult Update([FromBody] ProgressUpdateRequest req)
    {
        var course = courseService.GetById(req.CourseId);
        if (course is null) return NotFound();

        var progress = progressService.UpdateProgress(
            DefaultUser, req.CourseId, req.LessonId, req.Completed, course.TotalLessons);
        return Ok(progress);
    }
}
