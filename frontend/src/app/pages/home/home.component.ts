import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { Category, Course, UserProgress } from '../../models/models';

interface InProgressCourse {
  course: Course;
  completedCount: number;
  progressPercent: number;
  nextLessonId: number | null;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, CourseCardComponent],
  template: `
    <div class="page">
      <!-- Hero -->
      <section class="hero">
        <div class="hero-badge">100% Free · Open Source</div>
        <h1 class="hero-title">Learn to Code.<br /><span class="gradient-text">Build Real Things.</span></h1>
        <p class="hero-sub">Structured courses from beginner to advanced, covering modern web, cloud, and data technologies.</p>
        <div class="hero-cta">
          <a routerLink="/courses" class="btn-primary">Browse All Courses</a>
          <a routerLink="/progress" class="btn-secondary">My Dashboard</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><span class="stat-num">{{ totalCourses }}</span><span class="stat-label">Courses</span></div>
          <div class="stat"><span class="stat-num">{{ totalLessons }}</span><span class="stat-label">Lessons</span></div>
          <div class="stat"><span class="stat-num">{{ totalCategories }}</span><span class="stat-label">Categories</span></div>
        </div>
      </section>

      <!-- Continue Learning -->
      <section class="section" *ngIf="inProgressCourses.length > 0">
        <div class="section-header">
          <h2 class="section-title">Continue Learning</h2>
          <a routerLink="/progress" class="see-all">View all →</a>
        </div>
        <div class="continue-grid">
          <div class="continue-card" *ngFor="let item of inProgressCourses">
            <div class="continue-card-body">
              <div class="continue-meta">
                <span class="continue-difficulty">{{ item.course.difficulty }}</span>
                <span class="continue-lessons">{{ item.completedCount }} / {{ item.course.totalLessons }} lessons</span>
              </div>
              <h3 class="continue-title">{{ item.course.title }}</h3>
              <div class="progress-bar-wrap">
                <div class="progress-bar-fill" [style.width.%]="item.progressPercent"></div>
              </div>
              <div class="continue-footer">
                <span class="progress-label">{{ item.progressPercent }}% complete</span>
                <a *ngIf="item.nextLessonId"
                   [routerLink]="['/courses', item.course.id, 'lessons', item.nextLessonId]"
                   class="btn-resume">Resume →</a>
                <a *ngIf="!item.nextLessonId"
                   [routerLink]="['/courses', item.course.id]"
                   class="btn-resume">View Course →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Categories -->
      <section class="section">
        <h2 class="section-title">Browse by Category</h2>
        <div class="category-grid">
          <a *ngFor="let cat of categories"
             [routerLink]="['/courses']" [queryParams]="{ categoryId: cat.id }"
             class="category-chip" [style.border-color]="cat.color">
            <span class="material-icons" [style.color]="cat.color">{{ cat.icon }}</span>
            <span>{{ cat.name }}</span>
          </a>
        </div>
      </section>

      <!-- Featured Courses -->
      <section class="section">
        <div class="section-header">
          <h2 class="section-title">Featured Courses</h2>
          <a routerLink="/courses" class="see-all">See all →</a>
        </div>
        <div class="courses-grid">
          <app-course-card *ngFor="let c of featuredCourses" [course]="c" />
        </div>
      </section>
    </div>
  `,
  styles: [`
    .page { padding: 80px 0 0; }
    .hero { text-align: center; padding: 5rem 2rem 3rem; background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%); }
    .hero-badge { display: inline-block; background: #1e293b; border: 1px solid #334155; color: #6366f1;
      font-size: 0.75rem; font-weight: 600; padding: 4px 12px; border-radius: 20px; margin-bottom: 1.5rem; }
    .hero-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; color: #f1f5f9; line-height: 1.1; margin: 0 0 1rem; }
    .gradient-text { background: linear-gradient(135deg, #6366f1, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero-sub { color: #94a3b8; font-size: 1.1rem; max-width: 560px; margin: 0 auto 2rem; line-height: 1.6; }
    .hero-cta { display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; }
    .btn-primary { background: #6366f1; color: white; padding: 0.75rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 600; transition: background .2s; }
    .btn-primary:hover { background: #4f46e5; }
    .btn-secondary { background: transparent; color: #94a3b8; padding: 0.75rem 2rem; border-radius: 8px; text-decoration: none; font-weight: 600; border: 1px solid #334155; transition: border-color .2s; }
    .btn-secondary:hover { border-color: #6366f1; color: #6366f1; }
    .hero-stats { display: flex; gap: 3rem; justify-content: center; border-top: 1px solid #1e293b; padding-top: 2rem; }
    .stat { display: flex; flex-direction: column; align-items: center; }
    .stat-num { font-size: 2rem; font-weight: 900; color: #6366f1; }
    .stat-label { font-size: 0.8rem; color: #64748b; text-transform: uppercase; letter-spacing: .05em; }
    .section { padding: 3rem 2rem; max-width: 1200px; margin: 0 auto; }
    .section-header { display: flex; justify-content: space-between; align-items: baseline; }
    .section-title { font-size: 1.5rem; font-weight: 800; color: #f1f5f9; margin: 0 0 1.5rem; }
    .see-all { color: #6366f1; text-decoration: none; font-size: 0.9rem; font-weight: 600; }
    .category-grid { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .category-chip { display: flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1.2rem; background: #1e293b;
      border: 1.5px solid; border-radius: 8px; text-decoration: none; color: #94a3b8;
      font-size: 0.85rem; font-weight: 500; transition: background .2s; }
    .category-chip:hover { background: #334155; }
    .material-icons { font-size: 1.1rem; }
    .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.25rem; }
    .continue-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.25rem; }
    .continue-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; overflow: hidden; transition: border-color .2s; }
    .continue-card:hover { border-color: #6366f1; }
    .continue-card-body { padding: 1.25rem; }
    .continue-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem; }
    .continue-difficulty { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: #6366f1; background: #1e1b4b; padding: 2px 8px; border-radius: 4px; }
    .continue-lessons { font-size: 0.78rem; color: #64748b; }
    .continue-title { font-size: 1rem; font-weight: 700; color: #f1f5f9; margin: 0 0 1rem; line-height: 1.35; }
    .progress-bar-wrap { background: #0f172a; border-radius: 99px; height: 6px; margin-bottom: 0.75rem; overflow: hidden; }
    .progress-bar-fill { height: 100%; background: linear-gradient(90deg, #6366f1, #a78bfa); border-radius: 99px; transition: width .3s ease; }
    .continue-footer { display: flex; justify-content: space-between; align-items: center; }
    .progress-label { font-size: 0.78rem; color: #64748b; }
    .btn-resume { background: #6366f1; color: white; padding: 0.4rem 1rem; border-radius: 6px; text-decoration: none; font-size: 0.82rem; font-weight: 600; transition: background .2s; }
    .btn-resume:hover { background: #4f46e5; }
  `]
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  featuredCourses: Course[] = [];
  inProgressCourses: InProgressCourse[] = [];
  totalCourses = 0;
  totalLessons = 0;
  totalCategories = 0;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getCategories().subscribe(cats => {
      this.categories = cats;
      this.totalCategories = cats.length;
    });

    forkJoin({
      courses: this.api.getCourses(),
      progress: this.api.getAllProgress()
    }).subscribe(({ courses, progress }) => {
      this.totalCourses = courses.length;
      this.totalLessons = courses.reduce((sum, c) => sum + c.totalLessons, 0);
      this.featuredCourses = courses.slice(0, 6);
      this.inProgressCourses = this.buildInProgress(courses, progress);
    });
  }

  private buildInProgress(courses: Course[], progressList: UserProgress[]): InProgressCourse[] {
    const started = progressList.filter(p => p.completedLessonIds.length > 0 && !p.isCompleted);
    started.sort((a, b) => new Date(b.lastAccessedAt).getTime() - new Date(a.lastAccessedAt).getTime());

    return started.slice(0, 3).reduce<InProgressCourse[]>((acc, p) => {
      const course = courses.find(c => c.id === p.courseId);
      if (!course) return acc;

      const completedSet = new Set(p.completedLessonIds);
      const nextLesson = [...course.lessons]
        .sort((a, b) => a.order - b.order)
        .find(l => !completedSet.has(l.id));

      const completedCount = p.completedLessonIds.length;
      const progressPercent = course.totalLessons > 0
        ? Math.round((completedCount / course.totalLessons) * 100)
        : 0;

      acc.push({ course, completedCount, progressPercent, nextLessonId: nextLesson?.id ?? null });
      return acc;
    }, []);
  }
}
