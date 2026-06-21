import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Quiz } from '../../models/models';

@Component({
  selector: 'app-quiz-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card" [routerLink]="['/quizzes', quiz.id]">
      <div class="card-header">
        <img [src]="quiz.thumbnail" [alt]="quiz.title" class="thumb"
             onerror="this.src='https://img.icons8.com/color/96/quiz.png'" />
        <span class="badge" [class]="'badge-' + quiz.difficulty.toLowerCase()">{{ quiz.difficulty }}</span>
      </div>
      <div class="card-body">
        <div class="category" *ngIf="quiz.category" [style.color]="quiz.category.color">
          <span class="material-icons">{{ quiz.category.icon }}</span>
          {{ quiz.category.name }}
        </div>
        <h3 class="title">{{ quiz.title }}</h3>
        <p class="desc">{{ quiz.description }}</p>
        <div class="meta">
          <span><span class="material-icons">star</span> {{ quiz.rating }}</span>
          <span><span class="material-icons">people</span> {{ quiz.attemptCount | number }}</span>
          <span><span class="material-icons">quiz</span> {{ quiz.totalQuestions }} questions</span>
        </div>
        <div class="score-bar" *ngIf="scorePercent > 0">
          <div class="score-fill" [style.width.%]="scorePercent"></div>
        </div>
        <div class="score-label" *ngIf="scorePercent > 0">{{ scorePercent }}% score</div>
      </div>
    </div>
  `,
  styles: [`
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; overflow: hidden;
      cursor: pointer; transition: border-color .2s, transform .2s; }
    .card:hover { border-color: #6366f1; transform: translateY(-2px); }
    .card-header { display: flex; justify-content: space-between; align-items: flex-start; padding: 1rem 1rem 0; }
    .thumb { width: 48px; height: 48px; object-fit: contain; }
    .badge { font-size: 0.7rem; font-weight: 600; padding: 2px 8px; border-radius: 20px; }
    .badge-beginner { background: #d1fae5; color: #065f46; }
    .badge-intermediate { background: #dbeafe; color: #1e40af; }
    .badge-advanced { background: #fde8d8; color: #9a3412; }
    .card-body { padding: 0.75rem 1rem 1rem; }
    .category { display: flex; align-items: center; gap: 4px; font-size: 0.75rem; font-weight: 600; margin-bottom: 0.4rem; }
    .material-icons { font-size: 0.9rem; }
    .title { font-size: 1rem; font-weight: 700; color: #f1f5f9; margin: 0 0 0.4rem; line-height: 1.3; }
    .desc { font-size: 0.8rem; color: #64748b; line-height: 1.5; margin: 0 0 0.75rem;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .meta { display: flex; gap: 0.75rem; flex-wrap: wrap; font-size: 0.75rem; color: #64748b; }
    .meta span { display: flex; align-items: center; gap: 2px; }
    .score-bar { height: 4px; background: #334155; border-radius: 2px; margin-top: 0.75rem; }
    .score-fill { height: 100%; background: linear-gradient(90deg, #6366f1, #a78bfa); border-radius: 2px; transition: width .5s; }
    .score-label { font-size: 0.72rem; color: #6366f1; font-weight: 600; margin-top: 4px; }
  `]
})
export class QuizCardComponent {
  @Input({ required: true }) quiz!: Quiz;
  @Input() scorePercent = 0;
}
