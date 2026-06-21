import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule, CommonModule],
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <a routerLink="/" class="brand-link">
          <span class="brand-icon">&#60;/&#62;</span>
          <span class="brand-text">DevHub</span>
        </a>
      </div>

      <div class="nav-links">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a>
        <a routerLink="/courses" routerLinkActive="active">Courses</a>
        <a routerLink="/quizzes" routerLinkActive="active">Quizzes</a>
        <a routerLink="/progress" routerLinkActive="active">My Progress</a>
      </div>

      <div class="nav-search">
        <input
          type="text"
          placeholder="Search courses..."
          [(ngModel)]="searchTerm"
          (keydown.enter)="onSearch()"
          class="search-input"
        />
        <button class="search-btn" (click)="onSearch()">
          <span class="material-icons">search</span>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      display: flex; align-items: center; gap: 2rem;
      padding: 0 2rem; height: 64px;
      background: #0f172a; border-bottom: 1px solid #1e293b;
    }
    .brand-link { display: flex; align-items: center; gap: 0.5rem; text-decoration: none; }
    .brand-icon { font-size: 1.4rem; font-weight: 900; color: #6366f1; font-family: monospace; }
    .brand-text { font-size: 1.25rem; font-weight: 700; color: #f1f5f9; }
    .nav-links { display: flex; gap: 1.5rem; }
    .nav-links a { color: #94a3b8; text-decoration: none; font-size: 0.9rem; font-weight: 500; transition: color .2s; }
    .nav-links a:hover, .nav-links a.active { color: #6366f1; }
    .nav-search { margin-left: auto; display: flex; align-items: center; background: #1e293b; border-radius: 8px; overflow: hidden; }
    .search-input {
      background: transparent; border: none; outline: none;
      color: #f1f5f9; padding: 0.5rem 1rem; width: 220px; font-size: 0.85rem;
    }
    .search-input::placeholder { color: #475569; }
    .search-btn {
      background: #6366f1; border: none; cursor: pointer;
      padding: 0.5rem 0.75rem; display: flex; align-items: center; color: white;
    }
    .search-btn:hover { background: #4f46e5; }
    .material-icons { font-size: 1.1rem; }
  `]
})
export class NavbarComponent {
  searchTerm = '';
  constructor(private router: Router) {}
  onSearch() {
    if (this.searchTerm.trim()) {
      this.router.navigate(['/courses'], { queryParams: { q: this.searchTerm.trim() } });
      this.searchTerm = '';
    }
  }
}
