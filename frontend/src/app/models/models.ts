export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  color: string;
}

export interface Lesson {
  id: number;
  courseId: number;
  title: string;
  content: string;
  order: number;
  durationMinutes: number;
  type: 'article' | 'video' | 'quiz';
}

export interface Course {
  id: number;
  title: string;
  description: string;
  categoryId: number;
  category?: Category;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  author: string;
  thumbnail: string;
  totalLessons: number;
  totalDurationMinutes: number;
  lessons: Lesson[];
  tags: string[];
  rating: number;
  enrolledCount: number;
}

export interface UserProgress {
  userId: string;
  courseId: number;
  completedLessonIds: number[];
  lastAccessedAt: string;
  isCompleted: boolean;
}

export interface QuizQuestion {
  id: number;
  quizId: number;
  text: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  order: number;
}

export interface Quiz {
  id: number;
  title: string;
  description: string;
  categoryId: number;
  category?: Category;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  author: string;
  thumbnail: string;
  totalQuestions: number;
  questions: QuizQuestion[];
  tags: string[];
  rating: number;
  attemptCount: number;
}

export interface QuizProgress {
  userId: string;
  quizId: number;
  answers: Record<number, number>;
  correctQuestionIds: number[];
  lastAccessedAt: string;
  isCompleted: boolean;
  score: number;
}
