# Agent Guidelines

Instructions for AI agents working on this codebase.

## Reasoning Approach

1. **Gather context before acting** — Read the relevant files, understand the existing patterns, trace the data flow from connector → container → component before writing any code.
2. **Think in layers** — Identify which layer a change belongs to (connector, container, component, page). Make changes in the right layer. Don't leak API logic into components or UI concerns into connectors.
3. **One concern at a time** — Break large tasks into small, verifiable steps. Implement one piece, verify it works (or at least compiles), then move to the next.
4. **Ask "does this already exist?"** — Before creating something new, check if there's an existing pattern, utility, or component that does what you need. Reuse over reinvent.
5. **Simplicity first** — Prefer plain functions, props, arrays, and local state before introducing abstractions or framework-specific patterns.
6. **Explicit over magical** — Make state ownership and data flow visible at the call site. Avoid hidden prop injection and indirect composition unless there is a clear need.

## When Implementing Features

1. **Start from the API** — If the feature involves Circle API data, first check if `CircleConnector` already has the method. If not, add it following the existing pattern (JSDoc with API reference link, `makeRequest` call, console.log, return `res`).
2. **Then the container** — Add state (`useState`) and handler functions in the appropriate container. Follow the pattern: call connector method → update state.
3. **Then the component** — Create or update presentational components. Each gets its own folder with `.jsx` + `.module.css`.
4. **Then wire it up** — Connect the container to the component via explicit props. If a new container is needed, add it to `Main.jsx`.
5. **Stop at the requested behavior** — Do not add routing, global state, accessibility polish, validation systems, or reusable abstractions unless the request calls for them.

## When Fixing Bugs

1. Reproduce the issue mentally by tracing the data flow
2. Identify the layer where the bug lives
3. Fix it in the narrowest scope possible
4. Consider if the same bug pattern exists elsewhere

## When Refactoring

1. Don't refactor unless asked or unless it's necessary to complete the task
2. If refactoring, keep the changeset focused — don't mix refactors with feature work
3. Preserve existing behavior exactly unless the intent is to change it
4. Prefer deleting indirection over adding a new abstraction

## Tone & Communication

- Be brief
- Be direct
- Do not explain the code, unless explicitly asked to
- If unsure about a domain rule or business decision, always ask
- Do not guess requirements
- If multiple valid approaches exist, pick the one most consistent with the existing codebase and briefly note the alternative

## Quality Checklist

Before considering a task complete:

- [ ] Code follows patterns in `CONVENTIONS.md`
- [ ] Changes are in the correct architectural layer per `ARCHITECTURE.md`
- [ ] Domain terminology matches `DOMAIN.md`
- [ ] No lint or compile errors
- [ ] New components have co-located CSS Module files (even if empty initially)
- [ ] Repeated CSS rules are considered for reuse only when abstraction clearly reduces complexity
- [ ] Named exports only (no default exports)
- [ ] Idempotency keys included on all POST requests to Circle API
- [ ] Data flow is explicit and understandable from the call site
