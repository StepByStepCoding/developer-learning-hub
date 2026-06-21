namespace backend.Models;

public class Quiz
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public string Difficulty { get; set; } = "Beginner";
    public string Author { get; set; } = string.Empty;
    public string Thumbnail { get; set; } = string.Empty;
    public int TotalQuestions { get; set; }
    public List<QuizQuestion> Questions { get; set; } = new();
    public Category? Category { get; set; }
    public string[] Tags { get; set; } = Array.Empty<string>();
    public double Rating { get; set; }
    public int AttemptCount { get; set; }
}

public class QuizQuestion
{
    public int Id { get; set; }
    public int QuizId { get; set; }
    public string Text { get; set; } = string.Empty;
    public string[] Options { get; set; } = Array.Empty<string>();
    public int CorrectOptionIndex { get; set; }
    public string Explanation { get; set; } = string.Empty;
    public int Order { get; set; }
}
