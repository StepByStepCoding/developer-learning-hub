import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'courses', loadComponent: () => import('./pages/courses/courses.component').then(m => m.CoursesComponent) },
  { path: 'courses/:id', loadComponent: () => import('./pages/course-detail/course-detail.component').then(m => m.CourseDetailComponent) },
  { path: 'courses/:courseId/lessons/:lessonId', loadComponent: () => import('./pages/lesson/lesson.component').then(m => m.LessonComponent) },
  { path: 'progress', loadComponent: () => import('./pages/progress/progress.component').then(m => m.ProgressComponent) },
  { path: 'quizzes', loadComponent: () => import('./pages/quizzes/quizzes.component').then(m => m.QuizzesComponent) },
  { path: 'quizzes/:id', loadComponent: () => import('./pages/quiz-detail/quiz-detail.component').then(m => m.QuizDetailComponent) },
  { path: 'quizzes/:quizId/questions/:questionId', loadComponent: () => import('./pages/quiz-question/quiz-question.component').then(m => m.QuizQuestionComponent) },
  { path: '**', redirectTo: '' }
];
