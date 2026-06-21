# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Backend** (from `backend/`):
```bash
dotnet run --launch-profile http   # http://localhost:5000
dotnet build
dotnet test
```

**Frontend** (from `frontend/`):
```bash
npm start        # ng serve → http://localhost:4200
npm run build
ng test          # Vitest
```

## Architecture

Two independent projects: `backend/` (ASP.NET Core 9) and `frontend/` (Angular 21).

### Backend

**Layer rules:**
- Controllers stay thin — no business logic, only call the service and return a result.
- All logic lives in Services.
- One file per entity: `Controllers/{Feature}Controller.cs`, `Services/{Feature}Service.cs`, `Models/{Feature}.cs`.
- Everything async — no blocking calls.
- EF Core via `AppDbContext` — no raw SQL. (The current implementation uses in-memory `DataSeeder` static classes as a stand-in until a DB is wired up.)

**Request flow:** Controller → Service → (DataSeeder / AppDbContext)

**Key wiring** (`Program.cs`):
- Services registered as singletons: `builder.Services.AddSingleton<CourseService>()`.
- JSON serialized camelCase: `JsonNamingPolicy.CamelCase`.
- CORS allows `http://localhost:4200`.

**Data pattern:** `DataSeeder` provides static seed data. Services load it in their constructor and hold it in private fields. Categories are a separate list; services join them onto their parent entities during construction (e.g. `course.Category = _categories.FirstOrDefault(c => c.Id == course.CategoryId)`).

**List vs detail responses:** List endpoints (e.g. `GET /api/courses`) strip child collections using a private `WithoutX` helper method that projects to a new object. Detail endpoints return the full object including children.

**API endpoints follow** `GET /api/{feature}`, `GET /api/{feature}/{id}`, `GET /api/{feature}/{parentId}/{childType}/{childId}`.

### Frontend

**All shared types** live in `src/app/models/models.ts` — one exported interface per model.

**All HTTP calls** go through `src/app/services/api.service.ts` (singleton, `providedIn: 'root'`). Base URL: `http://localhost:5000/api`. Methods return `Observable<T>` via `HttpClient`. Query params built with `HttpParams`.

**Routing** (`src/app/app.routes.ts`): All routes use lazy-loaded standalone components via dynamic `import()`. Query params (`?categoryId=`, `?difficulty=`, `?q=`) drive filtering. Route params (`:id`, `:courseId/lessons/:lessonId`) address resources.

**Component conventions:**
- All components are standalone (`standalone: true`), with their imports, template, and styles in a single `.ts` file.
- Pages (smart components, fetch data) live in `src/app/pages/`.
- Reusable presentational components live in `src/app/components/`.
- State is component-local — no NgRx or shared stores. Components call `api.service` directly and `.subscribe()` to handle results.

**Markdown rendering:** Lesson content is stored as markdown strings. `LessonComponent` renders it via a local `renderMarkdown()` regex method and binds the result with `[innerHTML]`.

**UI conventions:** Dark theme, indigo accent (`#6366f1`). Material Icons via CDN (`<span class="material-icons">`). Difficulty badges use fixed CSS classes: `badge-beginner`, `badge-intermediate`, `badge-advanced`.
