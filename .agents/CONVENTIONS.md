# Coding Conventions

## Tech Stack

- **React 19** with functional components (no class components)
- **Vite 8** for bundling and dev server
- **CSS Modules** (`*.module.css`) for component-scoped styling
- **Pico CSS** as the base CSS framework (loaded from `public/css/pico.css`)
- No state management library — plain `useState` and prop drilling
- No routing library — single-page layout with sections
- No TypeScript — plain JavaScript (`.js` / `.jsx`)

## File & Folder Structure

- **Components** live in `src/components/<component-name>/` — each gets its own folder with a `.jsx` and a `.module.css`
- **Containers** (smart components that orchestrate state and API calls) live in `src/containers/<container-name>/`
- **Pages** live in `src/pages/`
- **Connectors** (API clients, storage) live in `src/connectors/`
- Name folders in `kebab-case`, files in `PascalCase.jsx` for components, `camelCase.js` for utilities

## Component Patterns

- Export components as **named arrow-function exports**: `export const MyComponent = ({ props }) => { ... };`
- Destructure props in the function signature
- Wrap JSX returns in `<>...</>` (fragments)
- Keep components small and focused — one visual concern per component
- Containers handle state and API calls; components are presentational
- Prefer explicit props and callbacks over hidden prop injection, context, or clever React APIs

## Styling

- Use **CSS Modules** for all component styling — import as `import styles from './X.module.css';`
- Apply classes via `className={styles.ClassName}`
- Leverage Pico CSS utility classes and semantic HTML where possible before writing custom CSS
- Global overrides go in `public/css/overrides.css`

## API / Connector Patterns

- All Circle API interaction goes through `CircleConnector` class methods
- Each method wraps a single REST call via `makeRequest()`
- Every mutating call includes an `idempotencyKey` (generated with `uuid`)
- Methods return `response.data` (unwrapped from Circle's envelope)
- Console-log results for debugging (`console.log('Fetched X', res)`)

## State Management

- Use React `useState` for local/container state
- For persisted state, use `StorageManager.useState()` which syncs to `localStorage`
- Pass dependencies and selected state explicitly as props
- No global state, no context providers (yet) — keep it simple

## Simplicity & Explicitness

- Prefer the simplest construct that solves the problem: functions, props, arrays, and local state first
- Use render props only when parent-owned state must be passed explicitly through composition
- Avoid adding files, layers, wrappers, or abstractions unless they clearly reduce complexity
- Prefer readable, local code over premature reuse; abstract only after a repeated pattern is stable
- Every addition should have a direct reason tied to the requested behavior

## Code Style

- Use `const` by default, `let` only when reassignment is needed
- Prefer arrow functions for components and handlers
- Use template literals for string interpolation
- Use optional chaining (`?.`) and nullish coalescing (`??`)
- Use spread syntax for object composition and conditional properties
- No semicolons preference: **use semicolons** (the codebase uses them)
- Single quotes for strings in JS, but JSX attribute values use single quotes too (e.g., `href={'#'}`)

## What NOT to Do

- Don't introduce TypeScript unless explicitly asked
- Don't add a state management library (Redux, Zustand, etc.) unless explicitly asked
- Don't add a router unless explicitly asked
- Don't create `index.js` barrel files — import directly from component files
- Don't use default exports — always use named exports
- Don't use `cloneElement`, context, router-like behavior, or other indirect composition patterns unless explicitly needed
