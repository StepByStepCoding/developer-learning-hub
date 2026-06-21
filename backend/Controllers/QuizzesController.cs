using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class QuizzesController(QuizService quizService) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll([FromQuery] int? categoryId, [FromQuery] string? difficulty) =>
        Ok(quizService.GetAll(categoryId, difficulty));

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var quiz = quizService.GetById(id);
        return quiz is null ? NotFound() : Ok(quiz);
    }

    [HttpGet("{quizId}/questions/{questionId}")]
    public IActionResult GetQuestion(int quizId, int questionId)
    {
        var question = quizService.GetQuestion(quizId, questionId);
        return question is null ? NotFound() : Ok(question);
    }
}
