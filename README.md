# React skills

Agent skills for building React apps: Vite SPA, TanStack Start, and Next.js. They follow current best practices and enforce one consistent house style.

| Skill                                                 | Use it for                                                                                                                                                              |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`react-conventions`](skills/react-conventions/SKILL.md)     | Every React/TS file: `import * as React from 'react'`, third-party vs internal import blocks, components, naming, formatting. Lint enforces nearly all of it            |
| [`react-project-setup`](skills/react-project-setup/SKILL.md) | New projects and tooling: pnpm 12 monorepo, Vite+ (`vp`), strict TS, lint/format/hooks/CI/Renovate, and tested templates for `vite-spa`, `tanstack-start`, and `nextjs` |
| [`react-architecture`](skills/react-architecture/SKILL.md)   | Where code lives: feature folders, `common/`, dependency rules (lint-enforced), keeping code next to its use, library wrappers, error and Suspense boundaries           |
| [`react-components`](skills/react-components/SKILL.md)       | Component and hook design: composition, small components, compound components, effects, reducers, props, accessibility                                                  |
| [`react-state-data`](skills/react-state-data/SKILL.md)       | State and data: TanStack Query, URL state, forms with Actions, Context, Zustand, Zod at trust boundaries                                                                |
| [`react-fullstack`](skills/react-fullstack/SKILL.md)         | TanStack Start and Next.js: what runs on the server vs the client, server functions and Server Actions, SSR and caching, hydration, auth                                |
| [`react-performance`](skills/react-performance/SKILL.md)     | Measuring first, React Compiler, transitions, code splitting, bundle size                                                                                               |
| [`react-testing`](skills/react-testing/SKILL.md)             | Integration-first tests with `vp test`: jsdom plus Vitest browser mode (Playwright), MSW, Playwright E2E, axe                                                           |

## House style

- `import * as React from 'react'`: React APIs are always accessed as `React.*`.
- Imports come in two blocks: third-party first, then internal (aliases, workspace packages, relative paths).
- Formatting: 80 columns, single quotes, no semicolons, trailing commas everywhere.
- Components are arrow functions with named exports, typed props, at most 5 props and about 150 lines. Handlers are `handle*` and callback props are `on*`. No nested ternaries, no index keys. Use React 19 APIs (ref as a prop, `React.use`, `<Context value>`).
- The conventions are lint rules, not review comments. Oxfmt plus Oxlint run through `vp check`, together with a small bundled Oxlint JS plugin and the TanStack Query/Router and Testing Library plugins.
- Every project is a pnpm 12 workspace from day one: the app lives in `apps/<name>`, and shared code moves to `packages/` once a second consumer needs it. Dependency versions are pinned exactly in a strict catalog.

## Install

With the [`skills`](https://github.com/vercel-labs/skills) CLI (works with Claude Code, Cursor, Codex, and other agents):

```bash
# all skills, into the current project
npx skills add phhien203/react-skills --skill '*'

# all skills, globally (user-level)
npx skills add phhien203/react-skills --skill '*' -g

# pick specific skills
npx skills add phhien203/react-skills --skill react-conventions --skill react-testing

# list what's available
npx skills add phhien203/react-skills --list
```

Or copy the folders under [`skills/`](skills) into your agent's skills directory by hand. For Claude Code, that's `~/.claude/skills/` (personal) or `.claude/skills/` (per repository).

Install all eight together: the skills link to each other (for example, `react-conventions` relies on the lint setup from `react-project-setup`).

## Scaffold a project

You need Node ≥ 24.11 and the Vite+ CLI (`curl -fsSL https://vite.plus | bash`). Run the bundled script from wherever the skills are installed:

```bash
node <skills-dir>/react-project-setup/scripts/create-workspace.mjs \
  --dir ./my-app --template vite-spa
# --template vite-spa | tanstack-start | nextjs
```

Or just ask your agent to "set up a new React project"; the `react-project-setup` skill runs the script for you.

## License

[MIT](LICENSE)
