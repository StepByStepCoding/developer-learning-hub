import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Quiz, QuizQuestion, QuizProgress } from '../../models/models';

@Component({
  selector: 'app-quiz-question',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="layout" *ngIf="quiz && question; else loading">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header" (click)="router.navigate(['/quizzes', quiz.id])">
          <span class="material-icons">arrow_back</span>
          <span class="quiz-title">{{ quiz.title }}</span>
        </div>
        <div class="score-mini">
          <div class="score-bar"><div class="score-fill" [style.width.%]="scorePercent"></div></div>
          <span>{{ progress?.score ?? 0 }}/{{ quiz.totalQuestions }} correct</span>
        </div>
        <div class="question-nav">
          <div *ngFor="let q of quiz.questions"
               class="nav-item"
               [class.active]="q.id === question.id"
               [class.correct]="isCorrect(q.id)"
               [class.wrong]="isAnswered(q.id) && !isCorrect(q.id)"
               (click)="navigateQuestion(q)">
            <span class="material-icons nav-icon">
              {{ isCorrect(q.id) ? 'check_circle' : (isAnswered(q.id) ? 'cancel' : 'help_outline') }}
            </span>
            <span class="nav-title">{{ q.order }}. {{ q.text | slice:0:50 }}{{ q.text.length > 50 ? '…' : '' }}</span>
          </div>
        </div>
      </aside>

      <!-- Main content -->
      <main class="content">
        <div class="question-header">
          <div class="question-meta">
            <span class="q-num">Question {{ question.order }} of {{ quiz.totalQuestions }}</span>
          </div>
          <h1>{{ question.text }}</h1>
        </div>

        <!-- Options -->
        <div class="options">
          <button
            *ngFor="let option of question.options; let i = index"
            class="option"
            [class.selected]="selectedOption === i && !submitted"
            [class.correct]="submitted && i === question.correctOptionIndex"
            [class.wrong]="submitted && selectedOption === i && i !== question.correctOptionIndex"
            [disabled]="submitted"
            (click)="selectOption(i)">
            <span class="option-letter">{{ letters[i] }}</span>
            <span class="option-text">{{ option }}</span>
            <span class="option-icon material-icons" *ngIf="submitted && i === question.correctOptionIndex">check_circle</span>
            <span class="option-icon material-icons" *ngIf="submitted && selectedOption === i && i !== question.correctOptionIndex">cancel</span>
          </button>
        </div>

        <!-- Explanation (shown after submission) -->
        <div class="explanation" *ngIf="submitted">
          <div class="result-badge" [class.correct-badge]="isCurrentCorrect" [class.wrong-badge]="!isCurrentCorrect">
            <span class="material-icons">{{ isCurrentCorrect ? 'check_circle' : 'cancel' }}</span>
            {{ isCurrentCorrect ? 'Correct!' : 'Incorrect' }}
          </div>
          <p>{{ question.explanation }}</p>
        </div>

        <!-- Footer -->
        <div class="question-footer">
          <button class="btn-outline" (click)="prevQuestion()" [disabled]="!hasPrev">
            <span class="material-icons">chevron_left</span> Previous
          </button>

          <button
            class="btn-submit"
            *ngIf="!submitted"
            [disabled]="selectedOption === null"
            (click)="submitAnswer()">
            Submit Answer
          </button>

          <button class="btn-primary" (click)="nextQuestion()" [disabled]="!hasNext">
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
    .quiz-title { font-size: 0.8rem; font-weight: 600; line-height: 1.3; }
    .score-mini { padding: 0.75rem 1rem; border-bottom: 1px solid #1e293b; }
    .score-bar { height: 4px; background: #1e293b; border-radius: 2px; margin-bottom: 4px; }
    .score-fill { height: 100%; background: #6366f1; border-radius: 2px; transition: width .4s; }
    .score-mini span { font-size: 0.7rem; color: #64748b; }
    .question-nav { padding: 0.5rem; flex: 1; }
    .nav-item { display: flex; align-items: flex-start; gap: 0.5rem; padding: 0.6rem 0.5rem; border-radius: 6px;
      cursor: pointer; transition: background .15s; }
    .nav-item:hover { background: #1e293b; }
    .nav-item.active { background: #1e293b; }
    .nav-item.active .nav-title { color: #6366f1; }
    .nav-item.correct .nav-icon { color: #10b981; }
    .nav-item.wrong .nav-icon { color: #ef4444; }
    .nav-icon { font-size: 1rem; color: #475569; flex-shrink: 0; margin-top: 1px; }
    .nav-title { font-size: 0.75rem; color: #94a3b8; line-height: 1.4; }
    .content { overflow-y: auto; padding: 2rem 3rem; background: #0f172a; }
    .question-header { margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid #1e293b; }
    .question-meta { margin-bottom: 0.75rem; }
    .q-num { color: #6366f1; font-size: 0.8rem; font-weight: 600; }
    h1 { font-size: 1.4rem; font-weight: 700; color: #f1f5f9; margin: 0; line-height: 1.4; }
    .options { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 2rem; }
    .option { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; background: #1e293b;
      border: 1.5px solid #334155; border-radius: 10px; cursor: pointer; text-align: left;
      transition: border-color .2s, background .2s; width: 100%; }
    .option:hover:not(:disabled) { border-color: #6366f1; background: #1e293b; }
    .option.selected { border-color: #6366f1; background: #1e1b4b; }
    .option.correct { border-color: #10b981; background: #064e3b22; }
    .option.wrong { border-color: #ef4444; background: #7f1d1d22; }
    .option:disabled { cursor: not-allowed; opacity: 0.85; }
    .option-letter { width: 28px; height: 28px; border-radius: 50%; background: #334155; color: #94a3b8;
      font-size: 0.8rem; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .option.selected .option-letter { background: #6366f1; color: white; }
    .option.correct .option-letter { background: #10b981; color: white; }
    .option.wrong .option-letter { background: #ef4444; color: white; }
    .option-text { flex: 1; font-size: 0.9rem; color: #cbd5e1; }
    .option-icon { font-size: 1.1rem; flex-shrink: 0; }
    .option.correct .option-icon { color: #10b981; }
    .option.wrong .option-icon { color: #ef4444; }
    .explanation { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1.25rem; margin-bottom: 2rem; }
    .result-badge { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.9rem; font-weight: 700;
      padding: 0.4rem 1rem; border-radius: 20px; margin-bottom: 0.75rem; }
    .correct-badge { background: #064e3b; color: #10b981; }
    .wrong-badge { background: #7f1d1d; color: #ef4444; }
    .result-badge .material-icons { font-size: 1rem; }
    .explanation p { color: #94a3b8; font-size: 0.88rem; line-height: 1.7; margin: 0; }
    .question-footer { display: flex; align-items: center; justify-content: space-between;
      padding-top: 1.5rem; border-top: 1px solid #1e293b; }
    button { display: flex; align-items: center; gap: 4px; padding: 0.6rem 1.25rem; border-radius: 8px;
      font-size: 0.85rem; font-weight: 600; cursor: pointer; border: none; transition: all .2s; }
    button:disabled { opacity: 0.4; cursor: not-allowed; }
    .btn-outline { background: transparent; border: 1px solid #334155; color: #94a3b8; }
    .btn-outline:hover:not(:disabled) { border-color: #6366f1; color: #6366f1; }
    .btn-primary { background: #6366f1; color: white; }
    .btn-primary:hover:not(:disabled) { background: #4f46e5; }
    .btn-submit { background: #6366f1; color: white; padding: 0.6rem 2rem; }
    .btn-submit:hover:not(:disabled) { background: #4f46e5; }
    .material-icons { font-size: 1.1rem; }
    .loading { display: flex; align-items: center; justify-content: center; height: 100vh; }
    .spinner { width: 40px; height: 40px; border: 3px solid #334155; border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class QuizQuestionComponent implements OnInit {
  quiz: Quiz | null = null;
  question: QuizQuestion | null = null;
  progress: QuizProgress | null = null;
  selectedOption: number | null = null;
  submitted = false;

  readonly letters = ['A', 'B', 'C', 'D'];

  get scorePercent(): number {
    if (!this.progress || !this.quiz || this.quiz.totalQuestions === 0) return 0;
    return Math.round((this.progress.score / this.quiz.totalQuestions) * 100);
  }

  get currentIndex(): number {
    return this.quiz?.questions.findIndex(q => q.id === this.question?.id) ?? -1;
  }

  get hasPrev(): boolean { return this.currentIndex > 0; }
  get hasNext(): boolean { return this.currentIndex < (this.quiz?.questions.length ?? 0) - 1; }

  get isCurrentCorrect(): boolean {
    return this.progress?.correctQuestionIds?.includes(this.question?.id ?? -1) ?? false;
  }

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit() {
    const quizId = +this.route.snapshot.paramMap.get('quizId')!;
    const questionId = +this.route.snapshot.paramMap.get('questionId')!;
    this.api.getQuiz(quizId).subscribe(q => {
      this.quiz = q;
      this.question = q.questions.find(qu => qu.id === questionId) ?? null;
      this.api.getQuizProgress(quizId).subscribe(p => {
        this.progress = p;
        this.restoreAnswerState();
      });
    });
  }

  private restoreAnswerState() {
    if (!this.question || !this.progress?.answers) return;
    const saved = this.progress.answers[this.question.id];
    if (saved !== undefined) {
      this.selectedOption = saved;
      this.submitted = true;
    }
  }

  selectOption(index: number) {
    if (!this.submitted) this.selectedOption = index;
  }

  submitAnswer() {
    if (this.selectedOption === null || !this.quiz || !this.question || this.submitted) return;
    this.api.submitAnswer(this.quiz.id, this.question.id, this.selectedOption).subscribe(p => {
      this.progress = p;
      this.submitted = true;
    });
  }

  isAnswered(questionId: number): boolean {
    return this.progress?.answers != null && questionId in this.progress.answers;
  }

  isCorrect(questionId: number): boolean {
    return this.progress?.correctQuestionIds?.includes(questionId) ?? false;
  }

  navigateQuestion(q: QuizQuestion) {
    this.router.navigate(['/quizzes', this.quiz!.id, 'questions', q.id]);
  }

  prevQuestion() {
    if (this.hasPrev) this.navigateQuestion(this.quiz!.questions[this.currentIndex - 1]);
  }

  nextQuestion() {
    if (this.hasNext) this.navigateQuestion(this.quiz!.questions[this.currentIndex + 1]);
  }
}
