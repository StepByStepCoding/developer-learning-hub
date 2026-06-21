import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Course, Lesson, UserProgress } from '../../models/models';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page" *ngIf="course; else loading">
      <div class="back-btn" (click)="router.navigate(['/courses'])">
        <span class="material-icons">arrow_back</span> Back to Courses
      </div>

      <div class="detail-layout">
        <!-- Left: course info -->
        <div class="course-info">
          <div class="course-header">
            <img [src]="course.thumbnail" [alt]="course.title" class="course-thumb"
                 onerror="this.src='https://img.icons8.com/color/96/code.png'" />
            <div>
              <div class="category-tag" *ngIf="course.category" [style.color]="course.category.color">
                <span class="material-icons">{{ course.category.icon }}</span>
                {{ course.category.name }}
              </div>
              <h1>{{ course.title }}</h1>
              <p class="author">by {{ course.author }}</p>
              <div class="meta-row">
                <span class="badge" [class]="'badge-' + course.difficulty.toLowerCase()">{{ course.difficulty }}</span>
                <span><span class="material-icons">star</span> {{ course.rating }}</span>
                <span><span class="material-icons">people</span> {{ course.enrolledCount | number }}</span>
                <span><span class="material-icons">schedule</span> {{ formatDuration(course.totalDurationMinutes) }}</span>
                <span><span class="material-icons">list</span> {{ course.totalLessons }} lessons</span>
              </div>
            </div>
          </div>

          <p class="description">{{ course.description }}</p>

          <div class="tags">
            <span class="tag" *ngFor="let tag of course.tags">#{{ tag }}</span>
          </div>

          <!-- Progress -->
          <div class="progress-section" *ngIf="progress">
            <div class="progress-header">
              <span class="progress-label">Your Progress</span>
              <span class="progress-pct">{{ progressPercent }}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" [style.width.%]="progressPercent"></div></div>
            <span class="completed-text" *ngIf="progress.isCompleted">
              <span class="material-icons">check_circle</span> Course Completed!
            </span>
          </div>
        </div>

        <!-- Right: lesson list -->
        <div class="lesson-list">
          <h2>Lessons</h2>
          <div class="lesson-item" *ngFor="let lesson of course.lessons"
               [class.completed]="isCompleted(lesson.id)"
               (click)="openLesson(lesson)">
            <div class="lesson-icon">
              <span class="material-icons" *ngIf="isCompleted(lesson.id)">check_circle</span>
              <span class="material-icons" *ngIf="!isCompleted(lesson.id) && lesson.type === 'video'">play_circle</span>
              <span class="material-icons" *ngIf="!isCompleted(lesson.id) && lesson.type === 'article'">article</span>
              <span class="material-icons" *ngIf="!isCompleted(lesson.id) && lesson.type === 'quiz'">quiz</span>
            </div>
            <div class="lesson-info">
              <span class="lesson-title">{{ lesson.order }}. {{ lesson.title }}</span>
              <span class="lesson-meta">{{ lesson.type }} · {{ lesson.durationMinutes }} min</span>
            </div>
            <span class="material-icons lesson-arrow">chevron_right</span>
          </div>
        </div>
      </div>
    </div>
    <ng-template #loading>
      <div class="loading"><div class="spinner"></div><p>Loading course...</p></div>
    </ng-template>
  `,
  styles: [`
    .page { padding: 80px 2rem 2rem; max-width: 1100px; margin: 0 auto; }
    .back-btn { display: inline-flex; align-items: center; gap: 4px; color: #94a3b8; cursor: pointer;
      font-size: 0.85rem; margin-bottom: 1.5rem; padding-top: 1.5rem; }
    .back-btn:hover { color: #6366f1; }
    .detail-layout { display: grid; grid-template-columns: 1fr 380px; gap: 2rem; }
    @media (max-width: 900px) { .detail-layout { grid-template-columns: 1fr; } }
    .course-header { display: flex; gap: 1.5rem; align-items: flex-start; margin-bottom: 1.5rem; }
    .course-thumb { width: 80px; height: 80px; object-fit: contain; }
    .category-tag { display: flex; align-items: center; gap: 4px; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.5rem; }
    h1 { font-size: 1.5rem; font-weight: 800; color: #f1f5f9; margin: 0 0 0.25rem; }
    .author { color: #64748b; font-size: 0.85rem; margin: 0 0 0.75rem; }
    .meta-row { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; font-size: 0.8rem; color: #64748b; }
    .meta-row span { display: flex; align-items: center; gap: 2px; }
    .badge { font-size: 0.7rem; font-weight: 600; padding: 2px 8px; border-radius: 20px; }
    .badge-beginner { background: #d1fae5; color: #065f46; }
    .badge-intermediate { background: #dbeafe; color: #1e40af; }
    .badge-advanced { background: #fde8d8; color: #9a3412; }
    .description { color: #94a3b8; line-height: 1.7; margin-bottom: 1rem; }
    .tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
    .tag { background: #1e293b; border: 1px solid #334155; color: #64748b; padding: 2px 10px; border-radius: 20px; font-size: 0.75rem; }
    .progress-section { background: #1e293b; border-radius: 12px; padding: 1.25rem; border: 1px solid #334155; }
    .progress-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .progress-label { font-size: 0.85rem; font-weight: 600; color: #94a3b8; }
    .progress-pct { font-size: 1.1rem; font-weight: 800; color: #6366f1; }
    .progress-bar { height: 8px; background: #334155; border-radius: 4px; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #6366f1, #a78bfa); border-radius: 4px; transition: width .5s; }
    .completed-text { display: flex; align-items: center; gap: 4px; color: #10b981; font-size: 0.85rem; font-weight: 600; margin-top: 0.75rem; }
    .lesson-list { background: #1e293b; border-radius: 12px; padding: 1.25rem; border: 1px solid #334155; height: fit-content; }
    .lesson-list h2 { font-size: 1rem; font-weight: 700; color: #f1f5f9; margin: 0 0 1rem; }
    .lesson-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: 8px;
      cursor: pointer; transition: background .2s; }
    .lesson-item:hover { background: #334155; }
    .lesson-item.completed .lesson-icon { color: #10b981; }
    .lesson-icon { color: #64748b; }
    .lesson-info { flex: 1; }
    .lesson-title { display: block; font-size: 0.85rem; font-weight: 600; color: #f1f5f9; }
    .lesson-meta { font-size: 0.75rem; color: #64748b; text-transform: capitalize; }
    .lesson-arrow { color: #475569; font-size: 1rem; }
    .material-icons { font-size: 1.25rem; }
    .loading { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 60vh; gap: 1rem; color: #64748b; }
    .spinner { width: 40px; height: 40px; border: 3px solid #334155; border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class CourseDetailComponent implements OnInit {
  course: Course | null = null;
  progress: UserProgress | null = null;

  get progressPercent(): number {
    if (!this.progress || !this.course || this.course.totalLessons === 0) return 0;
    return Math.round((this.progress.completedLessonIds.length / this.course.totalLessons) * 100);
  }

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.api.getCourse(id).subscribe(c => {
      this.course = c;
      this.api.getCourseProgress(id).subscribe(p => this.progress = p);
    });
  }

  isCompleted(lessonId: number): boolean {
    return this.progress?.completedLessonIds.includes(lessonId) ?? false;
  }

  openLesson(lesson: Lesson) {
    this.router.navigate(['/courses', this.course!.id, 'lessons', lesson.id]);
  }

  formatDuration(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  }
}
