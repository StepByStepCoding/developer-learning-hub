namespace backend.Models;

public class QuizProgress
{
    public string UserId { get; set; } = "guest";
    public int QuizId { get; set; }
    public Dictionary<int, int> Answers { get; set; } = new();
    public List<int> CorrectQuestionIds { get; set; } = new();
    public DateTime LastAccessedAt { get; set; } = DateTime.UtcNow;
    public bool IsCompleted { get; set; }
    public int Score { get; set; }
}

public class QuizAnswerRequest
{
    public int QuizId { get; set; }
    public int QuestionId { get; set; }
    public int SelectedOptionIndex { get; set; }
}
