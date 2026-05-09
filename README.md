# React Starter App

Opinionated React 19 + Vite + TypeScript template with a complete app foundation: routing, API layer, React Query, i18n (en/ar with RTL), auth scaffolding, FormProvider-based forms, server-driven data tables, theme tokens, and the full shadcn/ui component library pre-organized into folders.

See [CLAUDE.md](./CLAUDE.md) for the full architectural rules and conventions.

## Quick start

```bash
# 1. Install
npm install

# 2. Configure env
cp .env.example .env.local
# edit .env.local with your API base URL

# 3. Run
npm run start              # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run start` | Dev server on port 3000 |
| `npm run build` | Type-check + Vite production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript only |
| `npm run preview` | Preview production build |
| `npm run shadcn:add -- <component>` | Add a shadcn/ui component (auto-organizes into folder, rewrites imports, regenerates barrel) |

## What's inside

- **Routing**: React Router v6, lazy pages, `AuthGuard`, `MainLayout` / `DashboardLayout`, `ErrorBoundary`
- **API layer**: typed `HttpClient` over Axios, `ApiEndpoints` with `pathBuilder`, ABP-style `AbpPagedResultDto`, error-aware interceptors
- **Server state**: React Query 5 with sensible defaults (5min stale, 1 retry, no refetch on focus)
- **URL state**: nuqs (`NuqsAdapter` wired in `App.tsx`)
- **Auth**: `AuthContext` with `login` / `logout` / `hasRole`, role constants in `@constants`
- **i18n**: i18next with `en` / `ar` locales, URL-path detection, auto `dir="rtl"` on `<html>`
- **Forms**: 17 `FormProvider`-based field wrappers (input, textarea, select, combobox, multi-combobox, checkbox, switch, slider, number, date picker, date range, file upload, button group, etc.)
- **Tables**: 10-piece data-table system — `DataTable`, `DataTableToolbar` (debounced search + per-column filters by `meta.variant`), `DataTablePagination`, `DataTableColumnHeader`, faceted/date/slider filters, plus `useDataTable` and `usePaginatedDataTableQuery` hooks
- **UI**: every shadcn/ui component (~55) pre-installed under `src/components/ui/<name>/`
- **Theme**: light/dark tokens for `blue`, `gray`, `error`, `success`, `warning` scales (25–950) plus semantic `tokens-*`
- **Tooling**: TS strict mode, ESLint flat config, Prettier, path aliases (`@components`, `@hooks`, `@utils`, …)

## Project structure

```
src/
├── api/                        # HttpClient, ApiEndpoints, handlers
├── app-config/                 # AppConfig (env-driven)
├── assets/                     # static + custom icons
├── components/
│   ├── ui/                     # shadcn primitives (folder per component)
│   ├── forms/                  # FormContainer + 17 field wrappers
│   ├── tables/                 # DataTable + filters + skeleton
│   └── shared/                 # Conditional, ErrorTooltip
├── layouts/                    # MainLayout, DashboardLayout, AuthGuard, ErrorBoundary
├── lib/
│   ├── contexts/               # AuthContext, ThemeContext
│   ├── hooks/{queries,mutations,shared,utils}/
│   ├── constants/, hoc/, utils/
├── locales/                    # en.json, ar.json, i18n config
├── pages/                      # route-level components
├── routes/                     # AppRouter + path constants
├── types/                      # DTOs, ApiError, Form types, ColumnMeta augmentation
├── validations/                # cross-feature Zod schemas
└── views/                      # reusable feature components
```

## Using as a template

### Option A — GitHub "Use this template"
Click **Use this template** → creates a new repo with no git history.

### Option B — degit
```bash
npx degit <owner>/react-starter-app my-new-app
cd my-new-app
bash scripts/init-template.sh   # rewrites name, title; resets git
```

### After cloning, bring everything to latest

```bash
npm install
npx npm-check-updates -u
npm install
npm run shadcn:add -- --all
npm run typecheck && npm run lint && npm run build
```

If a major bump breaks something, undo that one package in `package.json` and re-run `npm install`.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:44300/api` | Backend API base URL (Axios) |
| `VITE_APP_NAME` | `React Starter App` | App display name |

Copy `.env.example` to `.env.local` and edit.

## Conventions in one paragraph

Path aliases over relatives. UI components imported from the barrel (`@components/ui`). Form fields wrapped in `FormContainer`. Tables driven by `useDataTable` + `usePaginatedDataTableQuery`. Server state in React Query, URL state in nuqs, global UI state in Context. No `any`. No raw `string` for status fields — use enums or literals. No hardcoded colors — theme tokens only. No business logic in UI components. See [CLAUDE.md](./CLAUDE.md) for the full rule set.

## License

MIT (or replace with whatever you ship).
