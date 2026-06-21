using backend.Data;
using backend.Models;

namespace backend.Services;

public class CourseService
{
    private readonly List<Course> _courses;
    private readonly List<Category> _categories;

    public CourseService()
    {
        _categories = DataSeeder.GetCategories();
        _courses = DataSeeder.GetCourses();

        foreach (var course in _courses)
            course.Category = _categories.FirstOrDefault(c => c.Id == course.CategoryId);
    }   

    public List<Course> GetAll(int? categoryId = null, string? difficulty = null)
    {
        var query = _courses.AsEnumerable();
        if (categoryId.HasValue) query = query.Where(c => c.CategoryId == categoryId);
        if (!string.IsNullOrEmpty(difficulty)) query = query.Where(c => c.Difficulty == difficulty);
        return query.Select(WithoutLessons).ToList();
    }

    public Course? GetById(int id) => _courses.FirstOrDefault(c => c.Id == id);

    public List<Category> GetCategories() => _categories;

    public List<Course> Search(string term)
    {
        var lower = term.ToLowerInvariant();
        return _courses
            .Where(c =>
                c.Title.Contains(lower, StringComparison.OrdinalIgnoreCase) ||
                c.Description.Contains(lower, StringComparison.OrdinalIgnoreCase) ||
                c.Tags.Any(t => t.Contains(lower, StringComparison.OrdinalIgnoreCase)) ||
                (c.Category?.Name.Contains(lower, StringComparison.OrdinalIgnoreCase) ?? false))
            .Select(WithoutLessons)
            .ToList();
    }

    public Lesson? GetLesson(int courseId, int lessonId) =>
        _courses.FirstOrDefault(c => c.Id == courseId)?.Lessons.FirstOrDefault(l => l.Id == lessonId);

    private static Course WithoutLessons(Course c) => new()
    {
        Id = c.Id, Title = c.Title, Description = c.Description, CategoryId = c.CategoryId,
        Difficulty = c.Difficulty, Author = c.Author, Thumbnail = c.Thumbnail,
        TotalLessons = c.TotalLessons, TotalDurationMinutes = c.TotalDurationMinutes,
        Tags = c.Tags, Rating = c.Rating, EnrolledCount = c.EnrolledCount, Category = c.Category
    };
}
