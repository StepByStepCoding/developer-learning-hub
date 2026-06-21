namespace backend.Models;

public class Course
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public string Difficulty { get; set; } = "Beginner"; // Beginner | Intermediate | Advanced
    public string Author { get; set; } = string.Empty;
    public string Thumbnail { get; set; } = string.Empty;
    public int TotalLessons { get; set; }
    public int TotalDurationMinutes { get; set; }
    public List<Lesson> Lessons { get; set; } = new();
    public Category? Category { get; set; }
    public string[] Tags { get; set; } = Array.Empty<string>();
    public double Rating { get; set; }
    public int EnrolledCount { get; set; }
}
