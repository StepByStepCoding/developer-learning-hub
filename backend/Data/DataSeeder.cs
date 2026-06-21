using backend.Models;

namespace backend.Data;

public static class DataSeeder
{
    public static List<Category> GetCategories() =>
    [
        new() { Id = 11, Name = "Web Development", Slug = "web-dev", Icon = "web", Color = "#4F46E5" },
        new() { Id = 12, Name = "Programming Languages", Slug = "languages", Icon = "code", Color = "#059669" },
        new() { Id = 13, Name = "Databases", Slug = "databases", Icon = "storage", Color = "#D97706" },
        new() { Id = 14, Name = "DevOps", Slug = "devops", Icon = "settings_suggest", Color = "#DC2626" },
        new() { Id = 15, Name = "Mobile", Slug = "mobile", Icon = "phone_android", Color = "#7C3AED" },
        new() { Id = 16, Name = "Data Science", Slug = "data-science", Icon = "bar_chart", Color = "#0284C7" },
    ];

    public static List<Course> GetCourses()
    {
        var courses = new List<Course>
        {
            new()
            {
                Id = 1, CategoryId = 11, Title = "Angular Complete Guide",
                Description = "Master Angular from scratch — components, routing, services, RxJS, and state management.",
                Difficulty = "Intermediate", Author = "Sarah Chen", Rating = 4.8, EnrolledCount = 12400,
                Tags = ["angular", "typescript", "rxjs", "spa"],
                Thumbnail = "https://img.icons8.com/color/96/angularjs.png",
                Lessons =
                [
                    new() { Id = 1, CourseId = 1, Order = 1, Title = "Introduction to Angular", DurationMinutes = 12, Type = "video",
                        Content = "## Introduction to Angular\n\nAngular is a TypeScript-based open-source web application framework maintained by Google.\n\n### Key Concepts\n- **Components** — the building blocks of Angular apps\n- **Modules** — organize code into cohesive blocks\n- **Services** — reusable business logic\n- **Dependency Injection** — Angular's DI system provides components with the services they need\n\n```typescript\n@Component({\n  selector: 'app-root',\n  template: '<h1>Hello Angular!</h1>'\n})\nexport class AppComponent {\n  title = 'my-app';\n}\n```\n\nAngular uses a component-based architecture which makes it easy to build scalable applications." },
                    new() { Id = 2, CourseId = 1, Order = 2, Title = "Components & Templates", DurationMinutes = 18, Type = "article",
                        Content = "## Components & Templates\n\nComponents control a patch of screen called a **view**.\n\n### Creating a Component\n```typescript\n@Component({\n  selector: 'app-hero',\n  templateUrl: './hero.component.html',\n  styleUrls: ['./hero.component.scss']\n})\nexport class HeroComponent {\n  hero = { id: 1, name: 'Windstorm' };\n}\n```\n\n### Template Syntax\n- `{{ expression }}` — interpolation\n- `[property]=\"value\"` — property binding\n- `(event)=\"handler()\"` — event binding\n- `*ngIf`, `*ngFor` — structural directives" },
                    new() { Id = 3, CourseId = 1, Order = 3, Title = "Routing & Navigation", DurationMinutes = 22, Type = "article",
                        Content = "## Routing & Navigation\n\nAngular Router enables navigation between views.\n\n```typescript\nconst routes: Routes = [\n  { path: '', component: HomeComponent },\n  { path: 'courses', component: CoursesComponent },\n  { path: 'courses/:id', component: CourseDetailComponent },\n  { path: '**', redirectTo: '' }\n];\n```\n\n### Router Outlet\nPlace `<router-outlet></router-outlet>` in your template where routed components should appear.\n\n### Navigation\n```typescript\nthis.router.navigate(['/courses', courseId]);\n```" },
                    new() { Id = 4, CourseId = 1, Order = 4, Title = "Services & Dependency Injection", DurationMinutes = 20, Type = "video",
                        Content = "## Services & Dependency Injection\n\nServices are singleton objects that get instantiated once during the lifetime of an application.\n\n```typescript\n@Injectable({ providedIn: 'root' })\nexport class CourseService {\n  private courses: Course[] = [];\n\n  getCourses(): Observable<Course[]> {\n    return this.http.get<Course[]>('/api/courses');\n  }\n}\n```\n\nInject the service into a component:\n```typescript\nconstructor(private courseService: CourseService) {}\n```" },
                    new() { Id = 5, CourseId = 1, Order = 5, Title = "RxJS & Observables", DurationMinutes = 25, Type = "article",
                        Content = "## RxJS & Observables\n\nRxJS is a library for reactive programming using Observables.\n\n### Key Operators\n- `map()` — transform values\n- `filter()` — filter values\n- `switchMap()` — switch to a new observable\n- `takeUntil()` — complete when another observable emits\n\n```typescript\nthis.searchControl.valueChanges.pipe(\n  debounceTime(300),\n  distinctUntilChanged(),\n  switchMap(term => this.courseService.search(term))\n).subscribe(results => this.results = results);\n```" },
                ]
            },
            new()
            {
                Id = 2, CategoryId = 12, Title = "C# for Beginners",
                Description = "Learn C# from zero — types, OOP, LINQ, async/await, and .NET fundamentals.",
                Difficulty = "Beginner", Author = "James Miller", Rating = 4.9, EnrolledCount = 18700,
                Tags = ["csharp", "dotnet", "oop", "linq"],
                Thumbnail = "https://img.icons8.com/color/96/c-sharp-logo.png",
                Lessons =
                [
                    new() { Id = 6, CourseId = 2, Order = 1, Title = "C# Basics & Setup", DurationMinutes = 15, Type = "video",
                        Content = "## C# Basics & Setup\n\nC# (C-Sharp) is a modern, object-oriented programming language developed by Microsoft.\n\n### Your First Program\n```csharp\nusing System;\n\nConsole.WriteLine(\"Hello, World!\");\n```\n\n### Value Types vs Reference Types\n- **Value types**: int, double, bool, struct, enum\n- **Reference types**: class, interface, delegate, string, array\n\n### Variables\n```csharp\nint age = 25;\nstring name = \"Alice\";\nbool isActive = true;\nvar inferred = 42; // compiler infers int\n```" },
                    new() { Id = 7, CourseId = 2, Order = 2, Title = "Object-Oriented Programming", DurationMinutes = 30, Type = "article",
                        Content = "## Object-Oriented Programming\n\n### Classes & Objects\n```csharp\npublic class Course\n{\n    public int Id { get; set; }\n    public string Title { get; set; } = string.Empty;\n    \n    public Course(int id, string title)\n    {\n        Id = id;\n        Title = title;\n    }\n    \n    public string GetSummary() => $\"Course {Id}: {Title}\";\n}\n```\n\n### Inheritance\n```csharp\npublic class VideoLesson : Lesson\n{\n    public string VideoUrl { get; set; } = string.Empty;\n    \n    public override void Display() => Console.WriteLine($\"Video: {Title}\");\n}\n```" },
                    new() { Id = 8, CourseId = 2, Order = 3, Title = "LINQ Essentials", DurationMinutes = 28, Type = "article",
                        Content = "## LINQ Essentials\n\nLINQ (Language Integrated Query) provides a consistent query syntax across different data sources.\n\n```csharp\nvar courses = new List<Course> { ... };\n\n// Method syntax\nvar beginnerCourses = courses\n    .Where(c => c.Difficulty == \"Beginner\")\n    .OrderBy(c => c.Title)\n    .Select(c => new { c.Id, c.Title })\n    .ToList();\n\n// Query syntax\nvar result = from c in courses\n             where c.Rating > 4.5\n             orderby c.EnrolledCount descending\n             select c;\n```" },
                    new() { Id = 9, CourseId = 2, Order = 4, Title = "Async/Await & Tasks", DurationMinutes = 22, Type = "video",
                        Content = "## Async/Await & Tasks\n\nAsync programming in C# avoids blocking the UI thread and improves scalability.\n\n```csharp\npublic async Task<List<Course>> GetCoursesAsync()\n{\n    var response = await httpClient.GetAsync(\"/api/courses\");\n    response.EnsureSuccessStatusCode();\n    return await response.Content.ReadFromJsonAsync<List<Course>>();\n}\n\n// Usage\nvar courses = await GetCoursesAsync();\n```\n\n### Task Parallel Library\n```csharp\nvar tasks = courseIds.Select(id => FetchCourseAsync(id));\nvar results = await Task.WhenAll(tasks);\n```" },
                ]
            },
            new()
            {
                Id = 3, CategoryId = 13, Title = "SQL & Database Design",
                Description = "Relational database fundamentals, SQL queries, indexing, and schema design best practices.",
                Difficulty = "Beginner", Author = "Priya Patel", Rating = 4.7, EnrolledCount = 9200,
                Tags = ["sql", "postgresql", "database", "schema"],
                Thumbnail = "https://img.icons8.com/color/96/sql.png",
                Lessons =
                [
                    new() { Id = 10, CourseId = 3, Order = 1, Title = "Introduction to SQL", DurationMinutes = 12, Type = "article",
                        Content = "## Introduction to SQL\n\nSQL (Structured Query Language) is the standard language for relational databases.\n\n### Basic Queries\n```sql\n-- Select all courses\nSELECT * FROM courses;\n\n-- Filter with WHERE\nSELECT title, difficulty FROM courses\nWHERE category_id = 1\nORDER BY rating DESC;\n\n-- Count enrolled students\nSELECT category_id, COUNT(*) as course_count\nFROM courses\nGROUP BY category_id\nHAVING COUNT(*) > 2;\n```" },
                    new() { Id = 11, CourseId = 3, Order = 2, Title = "Joins & Relationships", DurationMinutes = 20, Type = "article",
                        Content = "## Joins & Relationships\n\n```sql\n-- INNER JOIN\nSELECT c.title, cat.name as category\nFROM courses c\nINNER JOIN categories cat ON c.category_id = cat.id;\n\n-- LEFT JOIN (include courses with no category)\nSELECT c.title, cat.name\nFROM courses c\nLEFT JOIN categories cat ON c.category_id = cat.id;\n\n-- Multiple joins\nSELECT c.title, l.title as lesson, up.completed\nFROM courses c\nJOIN lessons l ON l.course_id = c.id\nLEFT JOIN user_progress up ON up.lesson_id = l.id;\n```" },
                    new() { Id = 12, CourseId = 3, Order = 3, Title = "Indexing & Performance", DurationMinutes = 18, Type = "video",
                        Content = "## Indexing & Performance\n\nIndexes speed up data retrieval at the cost of additional write overhead.\n\n```sql\n-- Create an index\nCREATE INDEX idx_courses_category ON courses(category_id);\nCREATE INDEX idx_lessons_course ON lessons(course_id);\n\n-- Composite index\nCREATE INDEX idx_progress_user_course ON user_progress(user_id, course_id);\n\n-- Analyze query plan\nEXPLAIN ANALYZE\nSELECT * FROM courses WHERE category_id = 1;\n```\n\n### When to Index\n- Columns used in WHERE clauses\n- Foreign key columns\n- Columns used in ORDER BY" },
                ]
            },
            new()
            {
                Id = 4, CategoryId = 14, Title = "Docker & Kubernetes",
                Description = "Containerize applications with Docker and orchestrate them at scale with Kubernetes.",
                Difficulty = "Advanced", Author = "Marcus Johnson", Rating = 4.6, EnrolledCount = 7800,
                Tags = ["docker", "kubernetes", "devops", "containers"],
                Thumbnail = "https://img.icons8.com/color/96/docker.png",
                Lessons =
                [
                    new() { Id = 13, CourseId = 4, Order = 1, Title = "Docker Fundamentals", DurationMinutes = 20, Type = "video",
                        Content = "## Docker Fundamentals\n\nDocker packages applications and their dependencies into lightweight containers.\n\n### Dockerfile\n```dockerfile\nFROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base\nWORKDIR /app\nEXPOSE 8080\n\nFROM mcr.microsoft.com/dotnet/sdk:9.0 AS build\nWORKDIR /src\nCOPY [\"backend.csproj\", \".\"]\nRUN dotnet restore\nCOPY . .\nRUN dotnet build -c Release -o /app/build\n\nFROM build AS publish\nRUN dotnet publish -c Release -o /app/publish\n\nFROM base AS final\nCOPY --from=publish /app/publish .\nENTRYPOINT [\"dotnet\", \"backend.dll\"]\n```\n\n```bash\ndocker build -t learning-hub .\ndocker run -p 8080:8080 learning-hub\n```" },
                    new() { Id = 14, CourseId = 4, Order = 2, Title = "Docker Compose", DurationMinutes = 18, Type = "article",
                        Content = "## Docker Compose\n\nCompose defines multi-container applications in a single YAML file.\n\n```yaml\nversion: '3.8'\nservices:\n  backend:\n    build: ./backend\n    ports:\n      - \"5000:8080\"\n    environment:\n      - ASPNETCORE_ENVIRONMENT=Development\n  frontend:\n    build: ./frontend\n    ports:\n      - \"4200:80\"\n    depends_on:\n      - backend\n```\n\n```bash\ndocker-compose up --build\ndocker-compose down\n```" },
                    new() { Id = 15, CourseId = 4, Order = 3, Title = "Kubernetes Basics", DurationMinutes = 30, Type = "article",
                        Content = "## Kubernetes Basics\n\nKubernetes automates deployment, scaling, and management of containerized applications.\n\n### Key Resources\n- **Pod** — smallest deployable unit\n- **Deployment** — manages replica sets\n- **Service** — exposes pods as a network service\n- **Ingress** — HTTP routing\n\n```yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: learning-hub-backend\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: backend\n  template:\n    spec:\n      containers:\n      - name: backend\n        image: learning-hub:latest\n        ports:\n        - containerPort: 8080\n```" },
                ]
            },
            new()
            {
                Id = 5, CategoryId = 11, Title = "ASP.NET Core Web API",
                Description = "Build production-ready REST APIs with ASP.NET Core 9 — middleware, auth, EF Core, and deployment.",
                Difficulty = "Intermediate", Author = "Sarah Chen", Rating = 4.8, EnrolledCount = 10500,
                Tags = ["aspnet", "csharp", "webapi", "rest", "efcore"],
                Thumbnail = "https://img.icons8.com/color/96/asp.png",
                Lessons =
                [
                    new() { Id = 16, CourseId = 5, Order = 1, Title = "Getting Started with ASP.NET Core", DurationMinutes = 15, Type = "video",
                        Content = "## Getting Started with ASP.NET Core\n\nASP.NET Core is a cross-platform, high-performance framework for building web APIs.\n\n### Minimal API\n```csharp\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllers();\n\nvar app = builder.Build();\napp.UseHttpsRedirection();\napp.MapControllers();\napp.Run();\n```\n\n### Controller\n```csharp\n[ApiController]\n[Route(\"api/[controller]\")]\npublic class CoursesController : ControllerBase\n{\n    [HttpGet]\n    public IActionResult GetAll() => Ok(courses);\n    \n    [HttpGet(\"{id}\")]\n    public IActionResult GetById(int id) => Ok(course);\n}\n```" },
                    new() { Id = 17, CourseId = 5, Order = 2, Title = "Middleware & Request Pipeline", DurationMinutes = 18, Type = "article",
                        Content = "## Middleware & Request Pipeline\n\nMiddleware components handle requests and responses in ASP.NET Core.\n\n```csharp\n// Built-in middleware\napp.UseExceptionHandler(\"/error\");\napp.UseHttpsRedirection();\napp.UseStaticFiles();\napp.UseRouting();\napp.UseAuthentication();\napp.UseAuthorization();\napp.MapControllers();\n\n// Custom middleware\napp.Use(async (context, next) =>\n{\n    // Before\n    await next(context);\n    // After\n});\n```" },
                    new() { Id = 18, CourseId = 5, Order = 3, Title = "Entity Framework Core", DurationMinutes = 25, Type = "article",
                        Content = "## Entity Framework Core\n\nEF Core is an ORM that lets you work with a database using .NET objects.\n\n```csharp\npublic class AppDbContext : DbContext\n{\n    public DbSet<Course> Courses => Set<Course>();\n    public DbSet<Lesson> Lessons => Set<Lesson>();\n    \n    protected override void OnModelCreating(ModelBuilder builder)\n    {\n        builder.Entity<Course>()\n            .HasMany(c => c.Lessons)\n            .WithOne()\n            .HasForeignKey(l => l.CourseId);\n    }\n}\n\n// Query\nvar courses = await db.Courses\n    .Include(c => c.Lessons)\n    .Where(c => c.CategoryId == id)\n    .ToListAsync();\n```" },
                ]
            },
            new()
            {
                Id = 6, CategoryId = 16, Title = "Python for Data Science",
                Description = "Data analysis and visualization with Python, pandas, NumPy, and matplotlib.",
                Difficulty = "Beginner", Author = "Aiko Tanaka", Rating = 4.9, EnrolledCount = 22000,
                Tags = ["python", "pandas", "numpy", "data", "visualization"],
                Thumbnail = "https://img.icons8.com/color/96/python.png",
                Lessons =
                [
                    new() { Id = 19, CourseId = 6, Order = 1, Title = "Python Crash Course", DurationMinutes = 20, Type = "video",
                        Content = "## Python Crash Course\n\nPython is the most popular language for data science due to its simplicity and rich ecosystem.\n\n```python\n# List comprehensions\ncourses = [c for c in all_courses if c['rating'] > 4.5]\n\n# Dictionary\ncourse = {\n    'title': 'Python for Data Science',\n    'students': 22000,\n    'rating': 4.9\n}\n\n# Functions\ndef top_courses(courses, n=5):\n    return sorted(courses, key=lambda c: c['rating'], reverse=True)[:n]\n```" },
                    new() { Id = 20, CourseId = 6, Order = 2, Title = "Pandas DataFrames", DurationMinutes = 28, Type = "article",
                        Content = "## Pandas DataFrames\n\npandas provides fast, flexible data structures for data analysis.\n\n```python\nimport pandas as pd\n\n# Create DataFrame\ndf = pd.DataFrame({\n    'course': ['Angular', 'C#', 'SQL'],\n    'students': [12400, 18700, 9200],\n    'rating': [4.8, 4.9, 4.7]\n})\n\n# Filter\ntop = df[df['rating'] >= 4.8]\n\n# Group & aggregate\nby_category = df.groupby('category')['students'].sum()\n\n# Sort\ndf.sort_values('students', ascending=False).head(10)\n```" },
                    new() { Id = 21, CourseId = 6, Order = 3, Title = "Data Visualization", DurationMinutes = 22, Type = "video",
                        Content = "## Data Visualization\n\n```python\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\n# Bar chart\nplt.figure(figsize=(10, 6))\nplt.bar(df['course'], df['students'], color='steelblue')\nplt.title('Students per Course')\nplt.xlabel('Course')\nplt.ylabel('Enrolled Students')\nplt.tight_layout()\nplt.show()\n\n# Seaborn heatmap\nsns.heatmap(df.corr(), annot=True, cmap='coolwarm')\n```" },
                ]
            },
        };

        // Populate computed fields
        foreach (var course in courses)
        {
            course.TotalLessons = course.Lessons.Count;
            course.TotalDurationMinutes = course.Lessons.Sum(l => l.DurationMinutes);
        }

        return courses;
    }
}
