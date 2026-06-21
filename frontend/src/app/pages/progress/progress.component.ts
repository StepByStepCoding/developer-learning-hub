import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Course, UserProgress } from '../../models/models';

interface CourseProgressSummary {
  course: Course;
  progress: UserProgress;
  percent: number;
}

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <h1>My Learning Dashboard</h1>

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <span class="material-icons">school</span>
          <div class="stat-value">{{ enrolled }}</div>
          <div class="stat-label">Courses Started</div>
        </div>
        <div class="stat-card completed">
          <span class="material-icons">verified</span>
          <div class="stat-value">{{ completed }}</div>
          <div class="stat-label">Courses Completed</div>
        </div>
        <div class="stat-card lessons">
          <span class="material-icons">check_circle</span>
          <div class="stat-value">{{ totalLessonsCompleted }}</div>
          <div class="stat-label">Lessons Completed</div>
        </div>
        <div class="stat-card time">
          <span class="material-icons">schedule</span>
          <div class="stat-value">{{ formatDuration(minutesLearned) }}</div>
          <div class="stat-label">Time Learned</div>
        </div>
      </div>

      <!-- Empty state -->
      <div class="empty" *ngIf="summaries.length === 0">
        <span class="material-icons">school</span>
        <h2>No courses started yet</h2>
        <p>Browse our courses and start learning today!</p>
        <a routerLink="/courses" class="btn-primary">Explore Courses</a>
      </div>

      <!-- Course progress list -->
      <div class="progress-list" *ngIf="summaries.length > 0">
        <h2>Your Courses</h2>
        <div class="progress-card" *ngFor="let s of summaries" [routerLink]="['/courses', s.course.id]">
          <div class="pc-left">
            <img [src]="s.course.thumbnail" [alt]="s.course.title"
                 onerror="this.src='https://img.icons8.com/color/96/code.png'" />
            <div class="pc-info">
              <h3>{{ s.course.title }}</h3>
              <p>by {{ s.course.author }} · {{ s.course.difficulty }}</p>
              <div class="pc-bar">
                <div class="bar"><div class="bar-fill" [style.width.%]="s.percent"></div></div>
                <span>{{ s.progress.completedLessonIds.length }}/{{ s.course.totalLessons }} lessons</span>
              </div>
            </div>
          </div>
          <div class="pc-right">
            <div class="pct" [class.done]="s.course.totalLessons > 0 && s.percent === 100">{{ s.percent }}%</div>
            <span class="done-badge" *ngIf="s.progress.isCompleted">
              <span class="material-icons">check_circle</span> Done
            </span>
            <a [routerLink]="['/courses', s.course.id]" class="resume-btn">
              {{ s.progress.isCompleted ? 'Review' : 'Resume' }} →
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 80px 2rem 2rem; max-width: 900px; margin: 0 auto; padding-top: 100px; }
    h1 { font-size: 1.75rem; font-weight: 800; color: #f1f5f9; margin-bottom: 1.5rem; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 2.5rem; }
    @media (max-width: 700px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
    .stat-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px;
      padding: 1.5rem; text-align: center; }
    .stat-card .material-icons { font-size: 2rem; color: #6366f1; display: block; margin-bottom: 0.5rem; }
    .stat-card.completed .material-icons { color: #10b981; }
    .stat-card.lessons .material-icons { color: #f59e0b; }
    .stat-card.time .material-icons { color: #0ea5e9; }
    .stat-value { font-size: 2rem; font-weight: 900; color: #f1f5f9; }
    .stat-label { font-size: 0.75rem; color: #64748b; margin-top: 4px; text-transform: uppercase; }
    .empty { text-align: center; padding: 4rem; }
    .empty .material-icons { font-size: 4rem; color: #334155; display: block; margin-bottom: 1rem; }
    .empty h2 { color: #f1f5f9; margin-bottom: 0.5rem; }
    .empty p { color: #64748b; margin-bottom: 1.5rem; }
    .btn-primary { display: inline-block; background: #6366f1; color: white; padding: 0.75rem 2rem;
      border-radius: 8px; text-decoration: none; font-weight: 600; }
    .progress-list h2 { font-size: 1.1rem; font-weight: 700; color: #f1f5f9; margin-bottom: 1rem; }
    .progress-card { display: flex; justify-content: space-between; align-items: center; gap: 1rem;
      background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1.25rem;
      margin-bottom: 0.75rem; cursor: pointer; transition: border-color .2s; }
    .progress-card:hover { border-color: #6366f1; }
    .pc-left { display: flex; gap: 1rem; align-items: center; flex: 1; }
    .pc-left img { width: 48px; height: 48px; object-fit: contain; flex-shrink: 0; }
    .pc-info h3 { font-size: 0.95rem; font-weight: 700; color: #f1f5f9; margin: 0 0 0.2rem; }
    .pc-info p { font-size: 0.75rem; color: #64748b; margin: 0 0 0.5rem; }
    .pc-bar { display: flex; align-items: center; gap: 0.5rem; }
    .bar { flex: 1; height: 4px; background: #334155; border-radius: 2px; min-width: 100px; }
    .bar-fill { height: 100%; background: #6366f1; border-radius: 2px; transition: width .4s; }
    .pc-bar span { font-size: 0.7rem; color: #64748b; white-space: nowrap; }
    .pc-right { display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem; }
    .pct { font-size: 1.5rem; font-weight: 900; color: #6366f1; }
    .pct.done { color: #10b981; }
    .done-badge { display: flex; align-items: center; gap: 2px; font-size: 0.75rem; color: #10b981; font-weight: 600; }
    .resume-btn { font-size: 0.8rem; color: #6366f1; text-decoration: none; font-weight: 600; }
    .material-icons { font-family: 'Material Icons'; font-size: 1.25rem; }
  `]
})
export class ProgressComponent implements OnInit {
  summaries: CourseProgressSummary[] = [];
  enrolled = 0;
  completed = 0;
  totalLessonsCompleted = 0;
  minutesLearned = 0;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getAllProgress().subscribe(progressList => {
      if (progressList.length === 0) return;
      this.api.getCourses().subscribe(courses => {
        this.summaries = progressList
          .filter(p => p.completedLessonIds.length > 0)
          .map(p => {
            const course = courses.find(c => c.id === p.courseId)!;
            if (!course) return null;
            const percent = Math.round((p.completedLessonIds.length / course.totalLessons) * 100);
            return { course, progress: p, percent };
          })
          .filter((s): s is CourseProgressSummary => s !== null);

        this.enrolled = this.summaries.length;
        this.completed = this.summaries.filter(s => s.progress.isCompleted).length;
        this.totalLessonsCompleted = this.summaries.reduce((sum, s) => sum + s.progress.completedLessonIds.length, 0);
        this.minutesLearned = this.summaries.reduce((sum, s) => {
          const completedLessons = s.course.lessons?.filter(l => s.progress.completedLessonIds.includes(l.id)) ?? [];
          return sum + completedLessons.reduce((m, l) => m + l.durationMinutes, 0);
        }, 0);
      });
    });
  }

  formatDuration(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  }
}
