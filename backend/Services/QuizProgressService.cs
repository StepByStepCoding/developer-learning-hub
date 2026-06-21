using backend.Models;

namespace backend.Services;

public class QuizProgressService
{
    private readonly Dictionary<string, Dictionary<int, QuizProgress>> _store = new();

    public QuizProgress GetProgress(string userId, int quizId)
    {
        if (_store.TryGetValue(userId, out var userMap) && userMap.TryGetValue(quizId, out var progress))
            return progress;
        return new QuizProgress { UserId = userId, QuizId = quizId };
    }

    public List<QuizProgress> GetAllProgress(string userId)
    {
        if (_store.TryGetValue(userId, out var userMap))
            return userMap.Values.ToList();
        return new List<QuizProgress>();
    }

    public QuizProgress SubmitAnswer(string userId, int quizId, int questionId, int selectedOption, bool isCorrect, int totalQuestions)
    {
        if (!_store.ContainsKey(userId))
            _store[userId] = new Dictionary<int, QuizProgress>();
        if (!_store[userId].ContainsKey(quizId))
            _store[userId][quizId] = new QuizProgress { UserId = userId, QuizId = quizId };

        var progress = _store[userId][quizId];
        progress.Answers[questionId] = selectedOption;

        if (isCorrect && !progress.CorrectQuestionIds.Contains(questionId))
            progress.CorrectQuestionIds.Add(questionId);
        else if (!isCorrect)
            progress.CorrectQuestionIds.Remove(questionId);

        progress.Score = progress.CorrectQuestionIds.Count;
        progress.LastAccessedAt = DateTime.UtcNow;
        progress.IsCompleted = progress.Answers.Count >= totalQuestions && totalQuestions > 0;

        return progress;
    }
}
