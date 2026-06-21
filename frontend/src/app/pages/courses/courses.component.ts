import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { Category, Course, UserProgress } from '../../models/models';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseCardComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>{{ searchTerm ? 'Search: "' + searchTerm + '"' : (activeCategoryName || 'All Courses') }}</h1>
        <span class="count">{{ filtered.length }} course{{ filtered.length !== 1 ? 's' : '' }}</span>
      </div>

      <!-- Filters -->
      <div class="filters">
        <div class="filter-group">
          <label>Category</label>
          <select [(ngModel)]="selectedCategory" (change)="applyFilters()">
            <option [ngValue]="null">All Categories</option>
            <option *ngFor="let cat of categories" [ngValue]="cat.id">{{ cat.name }}</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Difficulty</label>
          <select [(ngModel)]="selectedDifficulty" (change)="applyFilters()">
            <option value="">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Sort by</label>
          <select [(ngModel)]="sortBy" (change)="applyFilters()">
            <option value="rating">Rating</option>
            <option value="enrolled">Most Popular</option>
            <option value="title">Title A-Z</option>
          </select>
        </div>
        <button class="reset-btn" (click)="reset()">Reset Filters</button>
      </div>

      <!-- Difficulty chips -->
      <div class="chips">
        <button class="chip" [class.active]="!selectedDifficulty" (click)="selectedDifficulty=''; applyFilters()">All</button>
        <button class="chip" [class.active]="selectedDifficulty==='Beginner'" (click)="selectedDifficulty='Beginner'; applyFilters()">Beginner</button>
        <button class="chip" [class.active]="selectedDifficulty==='Intermediate'" (click)="selectedDifficulty='Intermediate'; applyFilters()">Intermediate</button>
        <button class="chip" [class.active]="selectedDifficulty==='Advanced'" (click)="selectedDifficulty='Advanced'; applyFilters()">Advanced</button>
      </div>

      <!-- Grid -->
      <div class="courses-grid" *ngIf="filtered.length > 0; else empty">
        <app-course-card *ngFor="let c of filtered" [course]="c" [progressPercent]="getProgress(c.id)" />
      </div>
      <ng-template #empty>
        <div class="empty-state">
          <span class="material-icons">search_off</span>
          <p>No courses match your filters.</p>
          <button class="reset-btn" (click)="reset()">Clear Filters</button>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .page { padding: 80px 2rem 2rem; max-width: 1200px; margin: 0 auto; }
    .page-header { display: flex; align-items: baseline; gap: 1rem; margin-bottom: 1.5rem; padding-top: 2rem; }
    .page-header h1 { font-size: 1.75rem; font-weight: 800; color: #f1f5f9; margin: 0; }
    .count { color: #64748b; font-size: 0.9rem; }
    .filters { display: flex; gap: 1rem; flex-wrap: wrap; align-items: flex-end; margin-bottom: 1rem; }
    .filter-group { display: flex; flex-direction: column; gap: 4px; }
    .filter-group label { font-size: 0.75rem; color: #64748b; font-weight: 600; text-transform: uppercase; }
    select {
      background: #1e293b; border: 1px solid #334155; color: #f1f5f9;
      padding: 0.5rem 1rem; border-radius: 8px; font-size: 0.85rem; outline: none; cursor: pointer;
    }
    .reset-btn { background: transparent; border: 1px solid #334155; color: #94a3b8;
      padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-size: 0.85rem; align-self: flex-end; }
    .reset-btn:hover { border-color: #6366f1; color: #6366f1; }
    .chips { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
    .chip { background: #1e293b; border: 1px solid #334155; color: #94a3b8;
      padding: 0.4rem 1rem; border-radius: 20px; cursor: pointer; font-size: 0.8rem; }
    .chip.active, .chip:hover { background: #6366f1; border-color: #6366f1; color: white; }
    .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.25rem; }
    .empty-state { text-align: center; padding: 4rem; color: #64748b; }
    .empty-state .material-icons { font-size: 3rem; display: block; margin-bottom: 1rem; }
    .material-icons { font-family: 'Material Icons'; }
  `]
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  filtered: Course[] = [];
  categories: Category[] = [];
  progressMap: Record<number, number> = {};

  searchTerm = '';
  selectedCategory: number | null = null;
  selectedDifficulty = '';
  sortBy = 'rating';

  get activeCategoryName(): string {
    return this.categories.find(c => c.id === this.selectedCategory)?.name ?? '';
  }

  constructor(private api: ApiService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.api.getCategories().subscribe(cats => this.categories = cats);
    this.api.getAllProgress().subscribe(progressList => {
      progressList.forEach(p => {
        this.progressMap[p.courseId] = 0; // will compute after courses load
      });
    });

    this.route.queryParams.subscribe(params => {
      this.searchTerm = params['q'] ?? '';
      this.selectedCategory = params['categoryId'] ? +params['categoryId'] : null;

      if (this.searchTerm) {
        this.api.search(this.searchTerm).subscribe(courses => {
          this.courses = courses;
          this.loadProgressAndFilter(courses);
        });
      } else {
        this.api.getCourses().subscribe(courses => {
          this.courses = courses;
          this.loadProgressAndFilter(courses);
        });
      }
    });
  }

  loadProgressAndFilter(courses: Course[]) {
    this.api.getAllProgress().subscribe(progressList => {
      progressList.forEach(p => {
        const course = courses.find(c => c.id === p.courseId);
        if (course && course.totalLessons > 0) {
          this.progressMap[p.courseId] = Math.round((p.completedLessonIds.length / course.totalLessons) * 100);
        }
      });
      this.applyFilters();
    });
  }

  applyFilters() {
    let result = [...this.courses];
    if (this.selectedCategory) result = result.filter(c => c.categoryId === this.selectedCategory);
    if (this.selectedDifficulty) result = result.filter(c => c.difficulty === this.selectedDifficulty);

    switch (this.sortBy) {
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'enrolled': result.sort((a, b) => b.enrolledCount - a.enrolledCount); break;
      case 'title': result.sort((a, b) => a.title.localeCompare(b.title)); break;
    }
    this.filtered = result;
  }

  getProgress(courseId: number): number {
    return this.progressMap[courseId] ?? 0;
  }

  reset() {
    this.selectedCategory = null;
    this.selectedDifficulty = '';
    this.sortBy = 'rating';
    this.searchTerm = '';
    this.applyFilters();
  }
}
