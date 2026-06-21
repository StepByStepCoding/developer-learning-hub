using backend.Models;

namespace backend.Data;

public static class QuizDataSeeder
{
    public static List<Quiz> GetQuizzes()
    {
        var quizzes = new List<Quiz>
        {
            new()
            {
                Id = 1, CategoryId = 11, Title = "JavaScript Fundamentals",
                Description = "Test your knowledge of core JavaScript concepts — types, closures, async, and quirky behavior.",
                Difficulty = "Beginner", Author = "Sarah Chen", Rating = 4.7, AttemptCount = 8500,
                Tags = ["javascript", "web", "fundamentals"],
                Thumbnail = "https://img.icons8.com/color/96/javascript.png",
                Questions =
                [
                    new() { Id = 1, QuizId = 1, Order = 1,
                        Text = "What does `typeof null` return in JavaScript?",
                        Options = ["\"null\"", "\"object\"", "\"undefined\"", "\"boolean\""],
                        CorrectOptionIndex = 1,
                        Explanation = "Due to a bug in early JavaScript that was never fixed for backwards-compatibility, typeof null returns \"object\" even though null is not an object." },
                    new() { Id = 2, QuizId = 1, Order = 2,
                        Text = "Which method converts a JSON string into a JavaScript object?",
                        Options = ["JSON.parse()", "JSON.stringify()", "JSON.decode()", "JSON.convert()"],
                        CorrectOptionIndex = 0,
                        Explanation = "JSON.parse() converts a JSON string to a JavaScript value. JSON.stringify() does the reverse — converts a JS value to a JSON string." },
                    new() { Id = 3, QuizId = 1, Order = 3,
                        Text = "What is the output of: console.log(0.1 + 0.2 === 0.3)?",
                        Options = ["true", "false", "undefined", "NaN"],
                        CorrectOptionIndex = 1,
                        Explanation = "Floating-point arithmetic in JavaScript (and most languages) can produce unexpected results. 0.1 + 0.2 equals 0.30000000000000004, not 0.3." },
                    new() { Id = 4, QuizId = 1, Order = 4,
                        Text = "Which of the following is NOT a valid variable declaration in JavaScript?",
                        Options = ["var x = 1", "let x = 1", "const x = 1", "int x = 1"],
                        CorrectOptionIndex = 3,
                        Explanation = "`int x = 1` is Java/C syntax. JavaScript uses var, let, and const. `var` is function-scoped, while `let` and `const` are block-scoped." },
                    new() { Id = 5, QuizId = 1, Order = 5,
                        Text = "What does the `===` operator check in JavaScript?",
                        Options = ["Value only", "Type only", "Both value and type", "Object reference"],
                        CorrectOptionIndex = 2,
                        Explanation = "`===` is the strict equality operator — it checks both value and type without coercion. `==` checks value only and performs type coercion." },
                ]
            },
            new()
            {
                Id = 2, CategoryId = 11, Title = "TypeScript & Angular",
                Description = "Challenge yourself on TypeScript types, Angular decorators, RxJS operators, and component design.",
                Difficulty = "Intermediate", Author = "Sarah Chen", Rating = 4.8, AttemptCount = 6300,
                Tags = ["typescript", "angular", "rxjs", "spa"],
                Thumbnail = "https://img.icons8.com/color/96/typescript.png",
                Questions =
                [
                    new() { Id = 6, QuizId = 2, Order = 1,
                        Text = "In TypeScript, what is the correct type for an array of strings?",
                        Options = ["string[]", "Array(string)", "String[]", "StringArray"],
                        CorrectOptionIndex = 0,
                        Explanation = "TypeScript supports two equivalent notations: `string[]` and `Array<string>`. `string[]` is the more common shorthand." },
                    new() { Id = 7, QuizId = 2, Order = 2,
                        Text = "Which decorator marks a class as an Angular component?",
                        Options = ["@NgModule", "@Injectable", "@Component", "@Directive"],
                        CorrectOptionIndex = 2,
                        Explanation = "@Component marks a class as an Angular component and lets you define its selector, template, and styles. @Injectable marks a class as a service." },
                    new() { Id = 8, QuizId = 2, Order = 3,
                        Text = "What does Angular's async pipe do in a template?",
                        Options = [
                            "Converts an Observable to a Promise",
                            "Subscribes to an Observable and returns its latest emitted value",
                            "Creates a new async function",
                            "Delays rendering until all data is loaded"
                        ],
                        CorrectOptionIndex = 1,
                        Explanation = "The async pipe subscribes to an Observable (or Promise) and returns its latest value. It also automatically unsubscribes when the component is destroyed." },
                    new() { Id = 9, QuizId = 2, Order = 4,
                        Text = "In TypeScript interfaces, properties are optional by default. How do you make one explicitly optional?",
                        Options = [
                            "Add the `required` keyword before it",
                            "Append `?` after the property name",
                            "Use the `optional` decorator",
                            "Properties in interfaces are always required; you cannot make them optional"
                        ],
                        CorrectOptionIndex = 1,
                        Explanation = "Append `?` after the property name to mark it as optional: `name?: string`. Properties without `?` are required by default." },
                    new() { Id = 10, QuizId = 2, Order = 5,
                        Text = "Which RxJS operator cancels the previous inner Observable when a new source value arrives?",
                        Options = ["mergeMap", "concatMap", "switchMap", "exhaustMap"],
                        CorrectOptionIndex = 2,
                        Explanation = "switchMap unsubscribes from the previous inner Observable when a new outer value arrives — perfect for search-as-you-type. mergeMap keeps all, concatMap queues, exhaustMap ignores new while one is active." },
                ]
            },
            new()
            {
                Id = 3, CategoryId = 12, Title = "C# Core Concepts",
                Description = "Assess your C# knowledge — types, OOP, LINQ, async patterns, and .NET runtime behavior.",
                Difficulty = "Intermediate", Author = "James Miller", Rating = 4.9, AttemptCount = 5100,
                Tags = ["csharp", "dotnet", "oop", "linq"],
                Thumbnail = "https://img.icons8.com/color/96/c-sharp-logo.png",
                Questions =
                [
                    new() { Id = 11, QuizId = 3, Order = 1,
                        Text = "What is the output of Console.WriteLine(10 / 3) in C#?",
                        Options = ["3.33", "3", "3.0", "Compile error"],
                        CorrectOptionIndex = 1,
                        Explanation = "Integer division in C# truncates the decimal. 10 / 3 = 3. To get 3.33, at least one operand must be a floating-point type: (double)10 / 3 or 10.0 / 3." },
                    new() { Id = 12, QuizId = 3, Order = 2,
                        Text = "Which access modifier makes a member visible only within its declaring class?",
                        Options = ["public", "protected", "internal", "private"],
                        CorrectOptionIndex = 3,
                        Explanation = "`private` restricts access to within the same class. `protected` allows subclass access; `internal` allows same-assembly access; `public` allows unrestricted access." },
                    new() { Id = 13, QuizId = 3, Order = 3,
                        Text = "What return type should an async method use when it returns a value of type T?",
                        Options = ["Task<T>", "Promise<T>", "async<T>", "IEnumerable<T>"],
                        CorrectOptionIndex = 0,
                        Explanation = "Async methods that return a value use Task<T>. Async methods with no return value use Task. The async keyword alone doesn't define a return type." },
                    new() { Id = 14, QuizId = 3, Order = 4,
                        Text = "Which LINQ method returns the first matching element and throws an exception if none is found?",
                        Options = ["FirstOrDefault()", "First()", "Single()", "Find()"],
                        CorrectOptionIndex = 1,
                        Explanation = "First() throws InvalidOperationException if no element matches. FirstOrDefault() returns default(T) (null for reference types) instead of throwing." },
                    new() { Id = 15, QuizId = 3, Order = 5,
                        Text = "What keyword prevents a C# class from being used as a base class?",
                        Options = ["abstract", "static", "sealed", "readonly"],
                        CorrectOptionIndex = 2,
                        Explanation = "`sealed` prevents inheritance. `abstract` forces the class to be inherited. `static` prevents instantiation. `readonly` applies to fields, not classes." },
                ]
            },
            new()
            {
                Id = 4, CategoryId = 13, Title = "SQL Fundamentals",
                Description = "Test your SQL skills — queries, joins, aggregations, indexing, and database design principles.",
                Difficulty = "Beginner", Author = "Priya Patel", Rating = 4.6, AttemptCount = 9800,
                Tags = ["sql", "database", "queries", "joins"],
                Thumbnail = "https://img.icons8.com/color/96/sql.png",
                Questions =
                [
                    new() { Id = 16, QuizId = 4, Order = 1,
                        Text = "Which SQL clause is used to filter rows AFTER grouping?",
                        Options = ["WHERE", "GROUP BY", "HAVING", "ORDER BY"],
                        CorrectOptionIndex = 2,
                        Explanation = "HAVING filters groups after GROUP BY aggregation. WHERE filters individual rows before grouping. You cannot use aggregate functions like COUNT() or SUM() in a WHERE clause." },
                    new() { Id = 17, QuizId = 4, Order = 2,
                        Text = "What does a LEFT JOIN return?",
                        Options = [
                            "Only rows that match in both tables",
                            "All rows from the left table plus matching rows from the right",
                            "All rows from the right table plus matching rows from the left",
                            "All rows from both tables regardless of match"
                        ],
                        CorrectOptionIndex = 1,
                        Explanation = "LEFT JOIN (or LEFT OUTER JOIN) returns all rows from the left table. If there's no match in the right table, NULL values fill the right-side columns." },
                    new() { Id = 18, QuizId = 4, Order = 3,
                        Text = "How do you count only distinct values in a column?",
                        Options = ["COUNT(*)", "COUNT(DISTINCT column)", "SUM(DISTINCT column)", "UNIQUE COUNT(column)"],
                        CorrectOptionIndex = 1,
                        Explanation = "COUNT(DISTINCT column) counts unique non-NULL values. COUNT(*) counts all rows including duplicates. DISTINCT inside an aggregate function is a standard SQL feature." },
                    new() { Id = 19, QuizId = 4, Order = 4,
                        Text = "What is the primary purpose of a database index?",
                        Options = [
                            "Enforce data validation rules",
                            "Speed up data retrieval for queries",
                            "Define foreign key relationships",
                            "Prevent duplicate rows"
                        ],
                        CorrectOptionIndex = 1,
                        Explanation = "Indexes speed up SELECT queries by allowing the database to find rows without scanning the entire table. They do come at a cost: slower INSERT/UPDATE/DELETE and extra storage." },
                    new() { Id = 20, QuizId = 4, Order = 5,
                        Text = "Which SQL keyword eliminates duplicate rows from a SELECT result?",
                        Options = ["UNIQUE", "DISTINCT", "NONDUPLICATE", "FILTER"],
                        CorrectOptionIndex = 1,
                        Explanation = "SELECT DISTINCT returns only unique rows. UNIQUE is used in CREATE TABLE for constraints, not in SELECT queries." },
                ]
            },
        };

        foreach (var quiz in quizzes)
            quiz.TotalQuestions = quiz.Questions.Count;

        return quizzes;
    }
}
