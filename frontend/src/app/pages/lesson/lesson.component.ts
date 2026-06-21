import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Course, Lesson, UserProgress } from '../../models/models';

@Component({
  selector: 'app-lesson',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="layout" *ngIf="course && lesson; else loading">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header" (click)="router.navigate(['/courses', course.id])">
          <span class="material-icons">arrow_back</span>
          <span class="course-title">{{ course.title }}</span>
        </div>
        <div class="progress-mini">
          <div class="progress-bar"><div class="progress-fill" [style.width.%]="progressPercent"></div></div>
          <span>{{ progress?.completedLessonIds?.length ?? 0 }}/{{ course.totalLessons }} lessons</span>
        </div>
        <div class="lesson-nav">
          <div *ngFor="let l of course.lessons"
               class="nav-item" [class.active]="l.id === lesson.id" [class.done]="isCompleted(l.id)"
               (click)="navigateLesson(l)">
            <span class="material-icons nav-icon">
              {{ isCompleted(l.id) ? 'check_circle' : (l.type === 'video' ? 'play_circle' : 'article') }}
            </span>
            <span class="nav-title">{{ l.order }}. {{ l.title }}</span>
          </div>
        </div>
      </aside>

      <!-- Main content -->
      <main class="content">
        <div class="lesson-header">
          <div class="lesson-meta">
            <span class="type-badge">{{ lesson.type }}</span>
            <span class="duration"><span class="material-icons">schedule</span> {{ lesson.durationMinutes }} min</span>
          </div>
          <h1>{{ lesson.title }}</h1>
        </div>

        <div class="lesson-body" [innerHTML]="renderMarkdown(lesson.content)"></div>

        <div class="lesson-footer">
          <button class="btn-outline" (click)="prevLesson()" [disabled]="!hasPrev">
            <span class="material-icons">chevron_left</span> Previous
          </button>

          <button
            class="btn-complete"
            [class.completed]="isCompleted(lesson.id)"
            (click)="toggleComplete()">
            <span class="material-icons">{{ isCompleted(lesson.id) ? 'check_circle' : 'radio_button_unchecked' }}</span>
            {{ isCompleted(lesson.id) ? 'Completed' : 'Mark as Complete' }}
          </button>

          <button class="btn-primary" (click)="nextLesson()" [disabled]="!hasNext">
            Next <span class="material-icons">chevron_right</span>
          </button>
        </div>
      </main>
    </div>
    <ng-template #loading>
      <div class="loading"><div class="spinner"></div></div>
    </ng-template>
  `,
  styles: [`
    .layout { display: grid; grid-template-columns: 300px 1fr; height: 100vh; padding-top: 64px; }
    .sidebar { background: #0f172a; border-right: 1px solid #1e293b; overflow-y: auto; display: flex; flex-direction: column; }
    .sidebar-header { display: flex; align-items: center; gap: 0.5rem; padding: 1rem; cursor: pointer; color: #94a3b8; border-bottom: 1px solid #1e293b; }
    .sidebar-header:hover { color: #6366f1; }
    .course-title { font-size: 0.8rem; font-weight: 600; line-height: 1.3; }
    .progress-mini { padding: 0.75rem 1rem; border-bottom: 1px solid #1e293b; }
    .progress-bar { height: 4px; background: #1e293b; border-radius: 2px; margin-bottom: 4px; }
    .progress-fill { height: 100%; background: #6366f1; border-radius: 2px; transition: width .4s; }
    .progress-mini span { font-size: 0.7rem; color: #64748b; }
    .lesson-nav { padding: 0.5rem; flex: 1; }
    .nav-item { display: flex; align-items: center; gap: 0.5rem; padding: 0.6rem 0.5rem; border-radius: 6px;
      cursor: pointer; transition: background .15s; }
    .nav-item:hover { background: #1e293b; }
    .nav-item.active { background: #1e293b; }
    .nav-item.active .nav-title { color: #6366f1; }
    .nav-item.done .nav-icon { color: #10b981; }
    .nav-icon { font-size: 1rem; color: #475569; flex-shrink: 0; }
    .nav-title { font-size: 0.78rem; color: #94a3b8; line-height: 1.3; }
    .content { overflow-y: auto; padding: 2rem 3rem; background: #0f172a; }
    .lesson-header { margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid #1e293b; }
    .lesson-meta { display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem; }
    .type-badge { background: #1e293b; color: #6366f1; border: 1px solid #334155; padding: 2px 10px;
      border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: capitalize; }
    .duration { display: flex; align-items: center; gap: 4px; color: #64748b; font-size: 0.8rem; }
    h1 { font-size: 1.75rem; font-weight: 800; color: #f1f5f9; margin: 0; }
    .lesson-body { color: #cbd5e1; line-height: 1.8; font-size: 0.95rem; }
    :host ::ng-deep .lesson-body h2 { font-size: 1.3rem; font-weight: 700; color: #f1f5f9; margin: 2rem 0 1rem; }
    :host ::ng-deep .lesson-body h3 { font-size: 1.1rem; font-weight: 600; color: #e2e8f0; margin: 1.5rem 0 0.75rem; }
    :host ::ng-deep .lesson-body p { margin: 0 0 1rem; }
    :host ::ng-deep .lesson-body pre { background: #1e293b; border-radius: 8px; padding: 1rem; overflow-x: auto;
      border: 1px solid #334155; margin: 1rem 0; }
    :host ::ng-deep .lesson-body code { font-family: 'Fira Code', monospace; font-size: 0.85rem; color: #a5f3fc; }
    :host ::ng-deep .lesson-body pre code { display: block; }
    :host ::ng-deep .lesson-body ul, :host ::ng-deep .lesson-body ol { padding-left: 1.5rem; margin: 0.5rem 0 1rem; }
    :host ::ng-deep .lesson-body li { margin-bottom: 0.25rem; }
    :host ::ng-deep .lesson-body strong { color: #f1f5f9; font-weight: 700; }
    .lesson-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 3rem;
      padding-top: 1.5rem; border-top: 1px solid #1e293b; }
    button { display: flex; align-items: center; gap: 4px; padding: 0.6rem 1.25rem; border-radius: 8px;
      font-size: 0.85rem; font-weight: 600; cursor: pointer; border: none; transition: all .2s; }
    button:disabled { opacity: 0.4; cursor: not-allowed; }
    .btn-outline { background: transparent; border: 1px solid #334155; color: #94a3b8; }
    .btn-outline:hover:not(:disabled) { border-color: #6366f1; color: #6366f1; }
    .btn-primary { background: #6366f1; color: white; }
    .btn-primary:hover:not(:disabled) { background: #4f46e5; }
    .btn-complete { background: #1e293b; border: 1.5px solid #334155; color: #64748b; }
    .btn-complete:hover { border-color: #10b981; color: #10b981; }
    .btn-complete.completed { background: #d1fae5; border-color: #10b981; color: #065f46; }
    .material-icons { font-size: 1.1rem; }
    .loading { display: flex; align-items: center; justify-content: center; height: 100vh; }
    .spinner { width: 40px; height: 40px; border: 3px solid #334155; border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class LessonComponent implements OnInit {
  course: Course | null = null;
  lesson: Lesson | null = null;
  progress: UserProgress | null = null;

  get progressPercent(): number {
    if (!this.progress || !this.course || this.course.totalLessons === 0) return 0;
    return Math.round((this.progress.completedLessonIds.length / this.course.totalLessons) * 100);
  }
  get currentIndex(): number {
    return this.course?.lessons.findIndex(l => l.id === this.lesson?.id) ?? -1;
  }
  get hasPrev(): boolean { return this.currentIndex > 0; }
  get hasNext(): boolean { return this.currentIndex < (this.course?.lessons.length ?? 0) - 1; }

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit() {
    const courseId = +this.route.snapshot.paramMap.get('courseId')!;
    const lessonId = +this.route.snapshot.paramMap.get('lessonId')!;
    this.api.getCourse(courseId).subscribe(c => {
      this.course = c;
      this.lesson = c.lessons.find(l => l.id === lessonId) ?? null;
      this.api.getCourseProgress(courseId).subscribe(p => this.progress = p);
    });
  }

  isCompleted(lessonId: number): boolean {
    return this.progress?.completedLessonIds.includes(lessonId) ?? false;
  }

  toggleComplete() {
    if (!this.lesson || !this.course) return;
    const completed = !this.isCompleted(this.lesson.id);
    this.api.updateProgress(this.course.id, this.lesson.id, completed).subscribe(p => {
      this.progress = p;
    });
  }

  navigateLesson(l: Lesson) {
    this.router.navigate(['/courses', this.course!.id, 'lessons', l.id]);
  }

  prevLesson() {
    if (this.hasPrev) this.navigateLesson(this.course!.lessons[this.currentIndex - 1]);
  }

  nextLesson() {
    if (this.hasNext) this.navigateLesson(this.course!.lessons[this.currentIndex + 1]);
  }

  renderMarkdown(content: string): string {
    return content
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(?!<[hup]|<\/[hup]|<pre|<\/pre)/gm, '<p>')
      .replace(/<p><\/p>/g, '');
  }
}
