using backend.Models;

namespace backend.Services;

public class ProgressService
{
    // In-memory store: userId -> courseId -> progress
    private readonly Dictionary<string, Dictionary<int, UserProgress>> _store = new();

    public UserProgress GetProgress(string userId, int courseId)
    {
        if (_store.TryGetValue(userId, out var userMap) && userMap.TryGetValue(courseId, out var progress))
            return progress;
        return new UserProgress { UserId = userId, CourseId = courseId };
    }

    public List<UserProgress> GetAllProgress(string userId)
    {
        if (_store.TryGetValue(userId, out var userMap))
            return userMap.Values.ToList();
        return new List<UserProgress>();
    }

    public UserProgress UpdateProgress(string userId, int courseId, int lessonId, bool completed, int totalLessons)
    {
        if (!_store.ContainsKey(userId))
            _store[userId] = new Dictionary<int, UserProgress>();

        if (!_store[userId].ContainsKey(courseId))
            _store[userId][courseId] = new UserProgress { UserId = userId, CourseId = courseId };

        var progress = _store[userId][courseId];

        if (completed && !progress.CompletedLessonIds.Contains(lessonId))
            progress.CompletedLessonIds.Add(lessonId);
        else if (!completed)
            progress.CompletedLessonIds.Remove(lessonId);

        progress.LastAccessedAt = DateTime.UtcNow;
        progress.IsCompleted = progress.CompletedLessonIds.Count >= totalLessons && totalLessons > 0;

        return progress;
    }
}
