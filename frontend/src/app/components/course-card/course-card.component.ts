import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/models';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="card" [routerLink]="['/courses', course.id]">
      <div class="card-thumbnail">
        <img [src]="course.thumbnail" [alt]="course.title" onerror="this.src='https://img.icons8.com/color/96/code.png'" />
        <span class="badge" [class]="'badge-' + course.difficulty.toLowerCase()">{{ course.difficulty }}</span>
      </div>
      <div class="card-body">
        <div class="category-tag" *ngIf="course.category" [style.color]="course.category.color">
          <span class="material-icons" style="font-size:0.9rem">{{ course.category.icon }}</span>
          {{ course.category.name }}
        </div>
        <h3 class="card-title">{{ course.title }}</h3>
        <p class="card-desc">{{ course.description }}</p>
        <div class="card-meta">
          <span><span class="material-icons">star</span> {{ course.rating }}</span>
          <span><span class="material-icons">people</span> {{ formatCount(course.enrolledCount) }}</span>
          <span><span class="material-icons">schedule</span> {{ formatDuration(course.totalDurationMinutes) }}</span>
        </div>
        <div class="progress-bar" *ngIf="progressPercent > 0">
          <div class="progress-fill" [style.width.%]="progressPercent"></div>
        </div>
        <div class="progress-label" *ngIf="progressPercent > 0">{{ progressPercent }}% complete</div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: #1e293b; border-radius: 12px; overflow: hidden; cursor: pointer;
      transition: transform .2s, box-shadow .2s; border: 1px solid #334155;
    }
    .card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(99,102,241,.2); }
    .card-thumbnail { position: relative; height: 120px; background: #0f172a; display: flex; align-items: center; justify-content: center; }
    .card-thumbnail img { width: 64px; height: 64px; object-fit: contain; }
    .badge { position: absolute; top: 8px; right: 8px; font-size: 0.7rem; font-weight: 600; padding: 2px 8px; border-radius: 20px; }
    .badge-beginner { background: #d1fae5; color: #065f46; }
    .badge-intermediate { background: #dbeafe; color: #1e40af; }
    .badge-advanced { background: #fde8d8; color: #9a3412; }
    .card-body { padding: 1rem; }
    .category-tag { display: flex; align-items: center; gap: 4px; font-size: 0.75rem; font-weight: 600; margin-bottom: 0.5rem; }
    .card-title { font-size: 1rem; font-weight: 700; color: #f1f5f9; margin: 0 0 0.4rem; line-height: 1.3; }
    .card-desc { font-size: 0.8rem; color: #94a3b8; margin: 0 0 0.75rem; line-height: 1.5;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .card-meta { display: flex; gap: 0.75rem; font-size: 0.75rem; color: #64748b; }
    .card-meta span { display: flex; align-items: center; gap: 2px; }
    .material-icons { font-size: 0.85rem; }
    .progress-bar { height: 4px; background: #334155; border-radius: 2px; margin-top: 0.75rem; }
    .progress-fill { height: 100%; background: #6366f1; border-radius: 2px; transition: width .4s; }
    .progress-label { font-size: 0.7rem; color: #6366f1; margin-top: 4px; }
  `]
})
export class CourseCardComponent {
  @Input() course!: Course;
  @Input() progressPercent = 0;

  formatCount(n: number): string {
    return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;
  }
  formatDuration(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  }
}
