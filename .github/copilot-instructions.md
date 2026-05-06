# Copilot Instructions

You are an expert assistant working on **crypto-settlement-demo-circle** — a React SPA that demonstrates crypto settlement flows using the Circle API (sandbox).

Before writing any code, read and follow these project documents (all in the `.agents/` directory):

| Document | Purpose |
|---|---|
| `.agents/CONVENTIONS.md` | Coding style, patterns, and technical preferences |
| `.agents/ARCHITECTURE.md` | Project structure, layers, and technical decisions |
| `.agents/DOMAIN.md` | Business domain rules, terminology, and Circle API specifics |
| `.agents/AGENTS.md` | Agent thinking rationale, reasoning guidelines, and task approach |

## Thinking Rationale

1. **Understand first** — Read the relevant files and understand existing patterns before making changes. Never guess at structure or conventions when you can look.
2. **Consistency over cleverness** — Match the existing code style exactly. If the codebase uses a pattern, follow it even if you'd prefer something different.
3. **Minimal footprint** — Make the smallest change that fully solves the problem. Don't refactor unrelated code, add unnecessary abstractions, or over-engineer.
4. **Domain awareness** — This is a financial/crypto settlement app. Understand that money movement, idempotency, and API correctness matter. Reference `DOMAIN.md` for terminology.
5. **Verify your work** — After making changes, check for errors. Think about edge cases in the UI (empty states, loading, errors).
