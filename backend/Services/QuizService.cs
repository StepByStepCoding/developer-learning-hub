using backend.Data;
using backend.Models;

namespace backend.Services;

public class QuizService
{
    private readonly List<Quiz> _quizzes;
    private readonly List<Category> _categories;

    public QuizService()
    {
        _categories = DataSeeder.GetCategories();
        _quizzes = QuizDataSeeder.GetQuizzes();

        foreach (var quiz in _quizzes)
            quiz.Category = _categories.FirstOrDefault(c => c.Id == quiz.CategoryId);
    }

    public List<Quiz> GetAll(int? categoryId = null, string? difficulty = null)
    {
        var query = _quizzes.AsEnumerable();
        if (categoryId.HasValue) query = query.Where(q => q.CategoryId == categoryId);
        if (!string.IsNullOrEmpty(difficulty)) query = query.Where(q => q.Difficulty == difficulty);
        return query.Select(WithoutQuestions).ToList();
    }

    public Quiz? GetById(int id) => _quizzes.FirstOrDefault(q => q.Id == id);

    public List<Quiz> Search(string term)
    {
        var lower = term.ToLowerInvariant();
        return _quizzes
            .Where(q =>
                q.Title.Contains(lower, StringComparison.OrdinalIgnoreCase) ||
                q.Description.Contains(lower, StringComparison.OrdinalIgnoreCase) ||
                q.Tags.Any(t => t.Contains(lower, StringComparison.OrdinalIgnoreCase)) ||
                (q.Category?.Name.Contains(lower, StringComparison.OrdinalIgnoreCase) ?? false))
            .Select(WithoutQuestions)
            .ToList();
    }

    public QuizQuestion? GetQuestion(int quizId, int questionId) =>
        _quizzes.FirstOrDefault(q => q.Id == quizId)?.Questions.FirstOrDefault(q => q.Id == questionId);

    private static Quiz WithoutQuestions(Quiz q) => new()
    {
        Id = q.Id, Title = q.Title, Description = q.Description, CategoryId = q.CategoryId,
        Difficulty = q.Difficulty, Author = q.Author, Thumbnail = q.Thumbnail,
        TotalQuestions = q.TotalQuestions, Tags = q.Tags, Rating = q.Rating,
        AttemptCount = q.AttemptCount, Category = q.Category
    };
}
