import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, Course, Lesson, UserProgress, Quiz, QuizQuestion, QuizProgress } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getCourses(categoryId?: number, difficulty?: string): Observable<Course[]> {
    let params = new HttpParams();
    if (categoryId) params = params.set('categoryId', categoryId);
    if (difficulty) params = params.set('difficulty', difficulty);
    return this.http.get<Course[]>(`${this.base}/courses`, { params });
  }

  getCourse(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.base}/courses/${id}`);
  }

  getLesson(courseId: number, lessonId: number): Observable<Lesson> {
    return this.http.get<Lesson>(`${this.base}/courses/${courseId}/lessons/${lessonId}`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.base}/categories`);
  }

  search(q: string): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.base}/search`, { params: { q } });
  }

  getAllProgress(): Observable<UserProgress[]> {
    return this.http.get<UserProgress[]>(`${this.base}/progress`);
  }

  getCourseProgress(courseId: number): Observable<UserProgress> {
    return this.http.get<UserProgress>(`${this.base}/progress/${courseId}`);
  }

  updateProgress(courseId: number, lessonId: number, completed: boolean): Observable<UserProgress> {
    return this.http.post<UserProgress>(`${this.base}/progress`, { courseId, lessonId, completed });
  }

  getQuizzes(categoryId?: number, difficulty?: string): Observable<Quiz[]> {
    let params = new HttpParams();
    if (categoryId) params = params.set('categoryId', categoryId);
    if (difficulty) params = params.set('difficulty', difficulty);
    return this.http.get<Quiz[]>(`${this.base}/quizzes`, { params });
  }

  getQuiz(id: number): Observable<Quiz> {
    return this.http.get<Quiz>(`${this.base}/quizzes/${id}`);
  }

  getQuizQuestion(quizId: number, questionId: number): Observable<QuizQuestion> {
    return this.http.get<QuizQuestion>(`${this.base}/quizzes/${quizId}/questions/${questionId}`);
  }

  getAllQuizProgress(): Observable<QuizProgress[]> {
    return this.http.get<QuizProgress[]>(`${this.base}/quiz-progress`);
  }

  getQuizProgress(quizId: number): Observable<QuizProgress> {
    return this.http.get<QuizProgress>(`${this.base}/quiz-progress/${quizId}`);
  }

  submitAnswer(quizId: number, questionId: number, selectedOptionIndex: number): Observable<QuizProgress> {
    return this.http.post<QuizProgress>(`${this.base}/quiz-progress`, { quizId, questionId, selectedOptionIndex });
  }
}
