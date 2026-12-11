# Project coding guide

## Project shape

- This is a small React and TypeScript project. Keep components, domain types/data, column definitions, state hooks, and tests in `src/` alongside the feature they support.
- Use TypeScript with strict checking. Prefer explicit domain types and let TypeScript infer straightforward local values.
- Use React function components and hooks. Keep reusable table behavior in hooks rather than embedding it all in the component.
- Use Vitest and Testing Library for component behavior. Tests run in jsdom.

## Coding conventions

- Use single quotes, omit statement-ending semicolons, and use trailing commas where the surrounding code does. Match the existing formatting in the file being changed.
- Use ES module `import`/`export` syntax. Use `import type` for imports used only as types.
- Prefer named exports for components, hooks, data, and configuration.
- Keep JSX readable and use semantic HTML elements and accessible names/roles for interactive controls and table structure.
- Use native React state and small focused hooks for local UI state. Keep derived values derived rather than duplicating them in state.
- Keep display formatting close to the relevant column configuration; keep domain types and sample data in `orders.ts`.
- Use descriptive camelCase for variables and functions, PascalCase for React components and types, and UPPER_SNAKE_CASE for shared constant maps or fixed values.
- Name component files with PascalCase (for example, `OrdersTable.tsx`); name hooks and utility modules with camelCase (for example, `useTableState.ts`, `orders.ts`). Test files use the source name plus `.test.tsx`.
- Write tests around observable user behavior with Testing Library queries by role or accessible name. Use `userEvent` for interactions.
- Avoid adding dependencies for behavior that can be implemented simply with the existing React and TypeScript setup.

## Commit messages

Use Conventional Commit style so the message identifies the kind of change:

```text
<type>(optional-scope): <imperative summary>
```

Use these types:

- `feat`: add or change user-facing functionality.
- `fix`: correct behavior that does not work as intended.
- `test`: add or update tests without changing production behavior.
- `refactor`: restructure code without changing behavior.
- `docs`: update documentation or project guidance.
- `chore`: maintenance work such as configuration or dependency updates.

Keep the summary concise, start it with an imperative verb, and omit the ending period. Add a body when useful to explain motivation or notable details. Examples:

```text
feat(orders): add status filtering
fix(pagination): keep the current page in range
test(orders): cover sorting and status filters
refactor(table): extract pagination state
docs: document project conventions
chore: update Vitest configuration
```
