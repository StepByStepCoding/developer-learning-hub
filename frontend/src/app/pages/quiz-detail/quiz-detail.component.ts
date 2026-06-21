import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Quiz, QuizQuestion, QuizProgress } from '../../models/models';

@Component({
  selector: 'app-quiz-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page" *ngIf="quiz; else loading">
      <div class="back-btn" (click)="router.navigate(['/quizzes'])">
        <span class="material-icons">arrow_back</span> Back to Quizzes
      </div>

      <div class="detail-layout">
        <!-- Left: quiz info -->
        <div class="quiz-info">
          <div class="quiz-header">
            <img [src]="quiz.thumbnail" [alt]="quiz.title" class="quiz-thumb"
                 onerror="this.src='https://img.icons8.com/color/96/quiz.png'" />
            <div>
              <div class="category-tag" *ngIf="quiz.category" [style.color]="quiz.category.color">
                <span class="material-icons">{{ quiz.category.icon }}</span>
                {{ quiz.category.name }}
              </div>
              <h1>{{ quiz.title }}</h1>
              <p class="author">by {{ quiz.author }}</p>
              <div class="meta-row">
                <span class="badge" [class]="'badge-' + quiz.difficulty.toLowerCase()">{{ quiz.difficulty }}</span>
                <span><span class="material-icons">star</span> {{ quiz.rating }}</span>
                <span><span class="material-icons">people</span> {{ quiz.attemptCount | number }}</span>
                <span><span class="material-icons">quiz</span> {{ quiz.totalQuestions }} questions</span>
              </div>
            </div>
          </div>

          <p class="description">{{ quiz.description }}</p>

          <div class="tags">
            <span class="tag" *ngFor="let tag of quiz.tags">#{{ tag }}</span>
          </div>

          <!-- Progress / Score -->
          <div class="score-section" *ngIf="progress && progress.answers && objectKeys(progress.answers).length > 0">
            <div class="score-header">
              <span class="score-label">Your Score</span>
              <span class="score-pct">{{ scorePercent }}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" [style.width.%]="scorePercent"></div></div>
            <div class="score-detail">
              {{ progress.score }} / {{ quiz.totalQuestions }} correct
              <span class="material-icons" *ngIf="progress.isCompleted" title="Quiz completed">check_circle</span>
            </div>
          </div>

          <button class="start-btn" (click)="startQuiz()">
            <span class="material-icons">{{ hasStarted ? 'play_arrow' : 'rocket_launch' }}</span>
            {{ hasStarted ? 'Continue Quiz' : 'Start Quiz' }}
          </button>
        </div>

        <!-- Right: question list -->
        <div class="question-list">
          <h2>Questions</h2>
          <div class="question-item" *ngFor="let q of quiz.questions"
               [class.answered]="isAnswered(q.id)"
               [class.correct]="isCorrect(q.id)"
               [class.wrong]="isAnswered(q.id) && !isCorrect(q.id)"
               (click)="openQuestion(q)">
            <div class="question-icon">
              <span class="material-icons" *ngIf="isCorrect(q.id)">check_circle</span>
              <span class="material-icons" *ngIf="isAnswered(q.id) && !isCorrect(q.id)">cancel</span>
              <span class="material-icons" *ngIf="!isAnswered(q.id)">help_outline</span>
            </div>
            <div class="question-info">
              <span class="question-title">{{ q.order }}. {{ q.text }}</span>
            </div>
            <span class="material-icons question-arrow">chevron_right</span>
          </div>
        </div>
      </div>
    </div>
    <ng-template #loading>
      <div class="loading"><div class="spinner"></div><p>Loading quiz...</p></div>
    </ng-template>
  `,
  styles: [`
    .page { padding: 80px 2rem 2rem; max-width: 1100px; margin: 0 auto; }
    .back-btn { display: inline-flex; align-items: center; gap: 4px; color: #94a3b8; cursor: pointer;
      font-size: 0.85rem; margin-bottom: 1.5rem; padding-top: 1.5rem; }
    .back-btn:hover { color: #6366f1; }
    .detail-layout { display: grid; grid-template-columns: 1fr 380px; gap: 2rem; }
    @media (max-width: 900px) { .detail-layout { grid-template-columns: 1fr; } }
    .quiz-header { display: flex; gap: 1.5rem; align-items: flex-start; margin-bottom: 1.5rem; }
    .quiz-thumb { width: 80px; height: 80px; object-fit: contain; }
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
    .score-section { background: #1e293b; border-radius: 12px; padding: 1.25rem; border: 1px solid #334155; margin-bottom: 1.25rem; }
    .score-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .score-label { font-size: 0.85rem; font-weight: 600; color: #94a3b8; }
    .score-pct { font-size: 1.1rem; font-weight: 800; color: #6366f1; }
    .progress-bar { height: 8px; background: #334155; border-radius: 4px; margin-bottom: 0.5rem; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #6366f1, #a78bfa); border-radius: 4px; transition: width .5s; }
    .score-detail { display: flex; align-items: center; gap: 6px; font-size: 0.82rem; color: #64748b; }
    .score-detail .material-icons { color: #10b981; font-size: 1rem; }
    .start-btn { display: flex; align-items: center; justify-content: center; gap: 0.5rem;
      width: 100%; padding: 0.75rem; background: #6366f1; color: white; border: none;
      border-radius: 10px; font-size: 0.95rem; font-weight: 700; cursor: pointer; transition: background .2s; }
    .start-btn:hover { background: #4f46e5; }
    .question-list { background: #1e293b; border-radius: 12px; padding: 1.25rem; border: 1px solid #334155; height: fit-content; }
    .question-list h2 { font-size: 1rem; font-weight: 700; color: #f1f5f9; margin: 0 0 1rem; }
    .question-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: 8px;
      cursor: pointer; transition: background .2s; }
    .question-item:hover { background: #334155; }
    .question-icon { flex-shrink: 0; color: #475569; }
    .question-item.correct .question-icon { color: #10b981; }
    .question-item.wrong .question-icon { color: #ef4444; }
    .question-info { flex: 1; }
    .question-title { display: block; font-size: 0.82rem; font-weight: 500; color: #94a3b8; line-height: 1.4; }
    .question-item.answered .question-title { color: #f1f5f9; }
    .question-arrow { color: #475569; font-size: 1rem; }
    .material-icons { font-size: 1.25rem; }
    .loading { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 60vh; gap: 1rem; color: #64748b; }
    .spinner { width: 40px; height: 40px; border: 3px solid #334155; border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class QuizDetailComponent implements OnInit {
  quiz: Quiz | null = null;
  progress: QuizProgress | null = null;

  get scorePercent(): number {
    if (!this.progress || !this.quiz || this.quiz.totalQuestions === 0) return 0;
    return Math.round((this.progress.score / this.quiz.totalQuestions) * 100);
  }

  get hasStarted(): boolean {
    return !!this.progress && Object.keys(this.progress.answers).length > 0;
  }

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.api.getQuiz(id).subscribe(q => {
      this.quiz = q;
      this.api.getQuizProgress(id).subscribe(p => this.progress = p);
    });
  }

  isAnswered(questionId: number): boolean {
    return this.progress?.answers != null && questionId in this.progress.answers;
  }

  isCorrect(questionId: number): boolean {
    return this.progress?.correctQuestionIds?.includes(questionId) ?? false;
  }

  openQuestion(q: QuizQuestion) {
    this.router.navigate(['/quizzes', this.quiz!.id, 'questions', q.id]);
  }

  startQuiz() {
    if (!this.quiz) return;
    const firstUnanswered = this.quiz.questions.find(q => !this.isAnswered(q.id));
    const target = firstUnanswered ?? this.quiz.questions[0];
    this.router.navigate(['/quizzes', this.quiz.id, 'questions', target.id]);
  }

  objectKeys(obj: Record<number, number>): number[] {
    return Object.keys(obj).map(Number);
  }
}
