using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/quiz-progress")]
public class QuizProgressController(QuizProgressService progressService, QuizService quizService) : ControllerBase
{
    private const string DefaultUser = "guest";

    [HttpGet]
    public IActionResult GetAll() => Ok(progressService.GetAllProgress(DefaultUser));

    [HttpGet("{quizId}")]
    public IActionResult GetByQuiz(int quizId) =>
        Ok(progressService.GetProgress(DefaultUser, quizId));

    [HttpPost]
    public IActionResult Submit([FromBody] QuizAnswerRequest req)
    {
        var quiz = quizService.GetById(req.QuizId);
        if (quiz is null) return NotFound();

        var question = quizService.GetQuestion(req.QuizId, req.QuestionId);
        if (question is null) return NotFound();

        var isCorrect = question.CorrectOptionIndex == req.SelectedOptionIndex;
        var progress = progressService.SubmitAnswer(
            DefaultUser, req.QuizId, req.QuestionId, req.SelectedOptionIndex, isCorrect, quiz.TotalQuestions);
        return Ok(progress);
    }
}
