namespace backend.Models;

public class UserProgress
{
    public string UserId { get; set; } = "guest";
    public int CourseId { get; set; }
    public List<int> CompletedLessonIds { get; set; } = new();
    public DateTime LastAccessedAt { get; set; } = DateTime.UtcNow;
    public bool IsCompleted { get; set; }
}

public class ProgressUpdateRequest
{
    public int CourseId { get; set; }
    public int LessonId { get; set; }
    public bool Completed { get; set; }
}
