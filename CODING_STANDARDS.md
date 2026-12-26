# Coding Standards & Guidelines

The coding standards of this project. They keep the codebase clean, readable
and easy to maintain.
---

## General Principles

- **Readability First:** Write code for humans to review, not just compilers. Prioritize clarity over cleverness.
- **KISS (Keep It Simple, Stupid):** Avoid over-engineering. Solve the problem at hand without unnecessary abstractions.
- **DRY (Don't Repeat Yourself):** Extract repeated logic into reusable functions or modules once a pattern is established (Rule of Three), provided it doesn't hurt readability.
- **Minimal Diffs:** Modify only the code directly required for the task. Do not refactor unrelated files or reorganize working logic unless explicitly instructed.
- **No Dead Code:** Never leave unused variables, unreachable branches, or commented-out blocks. Delete obsolete code completely.

---

## Architecture & Code Structure

- **Feature-Based Modularity:** Organize code by business domain/feature rather than technical file type. Keep a feature's transport handlers, business logic, data access, validation schemas, and tests colocated.
- **Strict Layering Inside Features:** Separate code into three distinct layers with one-way dependencies (`Transport -> Service -> Repository`):
  - **Transport (Routes/Handlers):** Handles input parsing, schema validation, and response formatting only. CLI commands and scheduled job entrypoints are transport too. No business logic or database calls.
  - **Service:** Contains business rules, authorization checks, and workflow orchestration, and decides which writes share a transaction. Takes validated, typed input. Must remain framework- and transport-agnostic (no HTTP request/response objects).
  - **Repository (Data Access):** Encapsulates all database queries and maps raw database records to domain types. Contains no business rules and calls no services.
- **Module Encapsulation:** Expose one minimal public interface per feature module (its `index.ts`). It exposes the module's service, never its repository. Another module's functions arrive as arguments from the app's wiring, and its types come with `import type` from its `index.ts`—never by importing another module's internal files or querying its database tables directly.
- **Shared Infrastructure Only:** Share only stateless, domain-agnostic utilities (e.g., database client, logger, base error types) between features. Never let shared code, `utils/`, or `helpers/` become a dumping ground for business logic. A domain type or rule stays in the module that owns it.
- **No Circular Dependencies:** Dependencies must flow strictly downward (`App wiring -> Transport -> Service -> Repository -> Shared code`). Never introduce circular imports between files or modules. Two modules that need each other share a concept that belongs in a third.
- **Lint Enforces the Layers:** A lint error on an import means the code sits in the wrong place: move it, never disable the rule.

---

## Naming Conventions

| Entity                    | Convention                                  | Example                                    |
| :------------------------ | :------------------------------------------ | :----------------------------------------- |
| **Variables & Functions** | `camelCase`                                 | `fetchUserRecord()`, `retryCount`          |
| **Booleans**              | Prefix with `is`, `has`, `can`, or `should` | `isActive`, `hasAccess`                    |
| **Types & Interfaces**    | `PascalCase` (no `I` prefix)                | `UserProfile`, `OrderStatus`               |
| **Constants & Enums**     | `UPPER_SNAKE_CASE`                          | `MAX_BATCH_SIZE`, `DEFAULT_TTL_MS`         |
| **Files & Directories**   | `kebab-case`                                | `request-timeout.ts`, `auth-middleware.ts` |

- **No Abbreviations:** Spell out words completely (`transactionId`, not `txId`), except for universally standard terms (`id`, `url`, `api`, `db`, `dto`).

---

## Functions & Modularity

- **Single Responsibility:** Each function should perform one well-defined task and stay under **40 lines**. The app's wiring (`createApp`, a job's entrypoint) is the exception: it reads top to bottom.
- **Parameter Limit:** Accept **3 or fewer** positional arguments. For 4 or more inputs, accept a single typed options object.
- **Guard Clauses:** Validate preconditions and return or throw early to keep nesting to a maximum of **2 levels**.

---

## Data Access & Persistence

- **Parameterized Queries:** Always use parameterized queries or the repository's query builder/ORM methods. Never interpolate variables directly into raw query strings.
- **Transactions for Multi-Step Writes:** Wrap operations that mutate multiple tables or dependent records inside an explicit database transaction.
- **Schema Isolation:** Keep database models/entities separate from external API DTOs. Map data explicitly at service or controller boundaries.
- **Avoid N+1 Queries:** Batch lookups or use joins when fetching related collections rather than querying inside loops.

---

## Error Handling & Logging

- **Validate at Boundaries:** Treat all external inputs (HTTP requests, environment variables, database payloads, webhooks) as untrusted and validate them at system entry points.
- **Typed Errors:** Throw custom error classes or return structured `Result` objects for expected domain failures. Never throw raw strings or generic `Error` instances without context.
- **No Silent Catches:** Every `catch` block must either handle the error meaningfully, wrap and rethrow it with context, or log it before failing.

---

## Testing & Verification

- **Verify Before Completing:** Run the project's type-checker, linter, formatter, and test suite (`bun run verify`) before finalizing any task.
- **Test Behavior, Not Internals:** Assert against public function outputs, state changes, and side effects rather than private implementation details.
- **Deterministic Tests:** Mock external network calls, clocks, and randomness. Tests must never rely on live external services or execution order.
- **AAA Structure:** Organize every test cleanly into **Arrange**, **Act**, and **Assert** phases.

---

## Agent Execution Rules

- **Do Not Reinvent the Wheel:** Before writing non-trivial utilities (e.g., date/time manipulation, schema validation, deep cloning, retries, rate limiting, or parsing), check `package.json` for an existing tool. If none is installed, prefer adopting a well-maintained, standard ecosystem library rather than writing complex custom implementations from scratch.
- **Tooling Compliance:** Rely on the repository's configured linter and formatter for code style. Do not manually alter formatting that conflicts with automated tool output.
- **Targeted Comments:** Only write comments to explain _why_ a non-obvious constraint, workaround, or business rule exists—never to narrate _what_ the code does.
