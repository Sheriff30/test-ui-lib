# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React 19 application built with Vite and TypeScript. Integrates with a abp backend and supports bilingual UI (English/Arabic with RTL). Uses shadcn/ui components built on Radix UI + Tailwind CSS v4.

## Commands

```bash
npm run start       # Dev server (port 3000)
npm run build       # Type-check (tsc -b) + Vite production build
npm run lint        # ESLint validation
npm run preview     # Preview production build
npm run shadcn:add  # Add shadcn/ui components (see usage below)
```

Production base path: `/`

### Adding shadcn/ui components

Use `npm run shadcn:add` (wraps `npx shadcn@latest add` and then moves the generated file into a folder, rewrites `@/lib/utils` → `@utils`, regenerates `src/components/ui/index.ts`):

```bash
npm run shadcn:add -- tooltip                  # single component
npm run shadcn:add -- dialog sheet popover     # multiple at once
npm run shadcn:add -- --all                    # every component (idempotent)
```

After running, review the generated file under `src/components/ui/<component>/<component>.tsx` and replace any hardcoded colors (`text-slate-*`, `bg-white`, etc.) with theme tokens (`text-foreground`, `bg-background`, …). Do **not** edit `components.json` — leaving aliases at shadcn defaults keeps the CLI working; the script handles the alias rewrite afterwards.

### Reusing this repo as a template

When using this codebase as a starter for a new project (via `degit`, GitHub "Use this template", or `git clone`), bring everything up to date in one pass:

```bash
npm install                              # install locked deps
npx npm-check-updates -u                 # bump package.json to newest versions
npm install                              # reinstall against new versions
npm run shadcn:add -- --all              # update every shadcn component to latest
npm run typecheck && npm run lint && npm run build   # verify nothing broke
```

If a major bump breaks something, undo that one package in `package.json` and re-run `npm install`.

### Keeping a project in sync with the template

Once you've forked the template into a real project, treat the divergence carefully:

- **Template-owned (don't customize, safe to pull updates):**
  `src/components/ui/`, `src/components/forms/`, `src/components/tables/`, `src/components/shared/`, `src/lib/hooks/shared/`, `src/lib/hooks/utils/`, `src/lib/utils/`, `src/api/config/`, `src/layouts/`, `scripts/`, `eslint.config.js`, `tsconfig*.json`, `vite.config.ts`, `index.css` (theme tokens).
- **Project-owned (customize freely, never sync from template):**
  `src/pages/`, `src/views/`, `src/api/handlers/`, `src/types/api/<your-domain>/`, `src/lib/hooks/queries/`, `src/lib/hooks/mutations/`, `src/lib/contexts/AuthContext.tsx` (project-specific role logic), `src/locales/`, `src/routes/`, `package.json` (`name`, deps you've added).

To pull a specific improvement from the template:

```bash
git remote add template https://github.com/<owner>/react-starter-app.git
git fetch template
git log template/main --oneline       # browse template history
git cherry-pick <commit-sha>          # pull just that commit
```

Avoid `git merge template/main` — it produces large conflicts because project-owned files diverge. Cherry-pick template-owned changes only.

## Mission

1. Code must compile in TypeScript strict mode
2. Code must pass ESLint/Prettier without bypassing
3. Use the folder structure, aliases, and import order defined below
4. Separate concerns: no business logic in UI components
5. Use React Query for server state, nuqs for URL state (if needed), Context only if necessary
6. Use the API layer pattern (ApiEndpoints + handlers + HttpClient)
7. Produce complete code (no TODOs/placeholders)
8. Do not add dependencies unless explicitly instructed

---

## Required Workflow (MANDATORY)

### Step 0 — Repository Pattern Scan (Must happen before coding)

Before implementing anything, you must scan and align with the codebase patterns by locating and referencing existing examples for:

1. An existing API handler (query + mutation) to mirror the style exactly
2. Existing React Query hooks (queries + mutations) naming and invalidation patterns
3. The Conditional component usage pattern
4. The reusable Form component usage pattern (FormProvider-based)
5. Existing UI component barrel import usage from `@components/ui`
6. Existing shared component barrel import usage from `@components/shared`
7. The `useDate` and `useTime` hooks for date/time formatting
8. The `cn` utility for conditional class names
9. Any similar existing feature to avoid duplication

If any of these are not available, clearly state the missing reference and apply the safest default consistent with these rules.

---

## Tech Stack

- **Framework**: React 19, React Router 6, Vite 6
- **Language**: TypeScript 5.5 (strict mode, noUnusedLocals, noUnusedParameters)
- **Styling**: Tailwind CSS 4 (utility-first), shadcn/ui (new-york style, neutral base color)
- **State**: React Context (auth, theme, products, bookmarks) + TanStack React Query 5 (server state)
- **Forms**: React Hook Form + Zod validation
- **Data tables**: TanStack React Table 8
- **HTTP**: Axios with typed HttpClient wrapper
- **i18n**: i18next (en/ar, URL-based language detection, RTL support)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Rich text**: Lexical editor

## Architecture

```
src/
├── api/
│   ├── config/              # ApiEndpoints, HttpClient, QueryClient, AxiosInstance
│   └── handlers/            # Domain-specific API handlers
├── app-config/              # App & data table configuration
├── assets/                  # Static assets (images, icons, fonts)
├── components/
│   ├── ui/                  # UI primitives (shadcn/ui)
│   ├── forms/               # React Hook Form wrappers
│   ├── shared/              # Reusable composite components
│   └── tables/              # TanStack React Table wrappers
├── layouts/                 # MainLayout, DashboardLayout, AuthGuard, ErrorBoundary
├── lib/
│   ├── hooks/
│   │   ├── queries/         # React Query hooks
│   │   ├── mutations/       # Mutation hooks
│   │   ├── shared/          # Shared utility hooks (useToast, useAppTranslation, etc.)
│   │   └── utils/           # Hook utilities (pagination, filters)
│   ├── contexts/            # React Context providers
│   ├── constants/           # App constants
│   ├── hoc/                 # Higher-order components
│   └── utils/               # Utility functions
├── pages/                   # Route-level components
├── routes/                  # React Router config
├── types/                   # TypeScript definitions (api/)
├── validations/             # Zod schemas
├── locales/                 # i18n translations (en.json, ar.json)
└── views/                   # Feature-level container components
```

---

## Hard Constraints

### A) Types Rules (Very Strict)

- **Prefer `type` instead of `interface`** (use interface only if absolutely necessary for extension/merging)
- **Global types** (DTOs, shared types) must live in `src/types/` and export through `src/types/index.ts`
- **Feature-specific Zod schemas** go in `src/views/<Feature>/schemas.ts`, NOT in `src/types/`
- No `any`, no implicit types, no unsafe casting
- Exported functions must have explicit return types, **EXCEPT React Query hooks** (let TypeScript infer from handlers)
- DTO naming: `EntityDto`, `EntityForCreateDto`, `EntityForUpdateDto`
- **Use enums or type literals for status/type fields** — never raw strings:

```typescript
// CORRECT
type EventStatus = 'scheduled' | 'cancelled' | 'completed';
enum EventStatus { Scheduled = 'scheduled', Cancelled = 'cancelled' }

// WRONG
status: string;  // Don't use raw string type
```

### B) Imports Rules (Strict)

Always use path aliases, never deep relative imports.

**UI components MUST be imported from the barrel only:**

```typescript
// CORRECT
import { Button, Input, Dialog } from '@components/ui';

// WRONG
import { Button } from '@components/ui/button';
```

**Shared components MUST be imported from the barrel only:**

```typescript
// CORRECT
import { EventCard, ConfirmDialog } from '@components/shared';

// WRONG
import { EventCard } from '@components/shared/event-card/EventCard';
```

**Import groups must follow this strict order with ONE empty line between:**

```typescript
// 1. React & core libraries
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

// 2. Third-party libraries
import { z } from 'zod';
import { useForm } from 'react-hook-form';

// 3. UI components (from barrel ONLY)
import { Button, Input, Dialog, Card, Badge } from '@components/ui';

// 4. Shared components
import { ConfirmDialog } from '@components/shared';

// 5. View components
import { FeatureCard } from '@views/Feature';

// 6. Contexts, then hooks
import { useTheme } from '@contexts';
import { useToast } from '@hooks/shared';
import { useUsersQuery } from '@hooks/queries';

// 7. Utils, constants, config
import { formatDate, cn } from '@utils';
import { ROLES } from '@constants';
import { AppConfig } from '@app-config';

// 8. Icons (Lucide for standard icons, custom icons from @assets/icons barrel)
import { Plus, Trash, Calendar } from 'lucide-react';
import { HeroCheckmark, DataLogo } from '@assets/icons';

// 9. Types (use `import type`)
import type { UserDto } from '@app-types';
```

**Custom Icons MUST be in `src/assets/icons/` and exported through barrel:**

```typescript
// CORRECT — Import custom icons from barrel
import { HeroCheckmark, DataiLogo } from '@assets/icons';

// WRONG — Inline SVG in component
<svg width="16" height="14" viewBox="0 0 16 14">...</svg>

// WRONG — Import from individual file
import HeroCheckmark from '@assets/icons/HeroCheckmark';
```

**Custom Icon Component Pattern:**

```typescript
// src/assets/icons/MyIcon.tsx
import { SVGProps } from 'react';

export default function MyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
      <path d="..." fill="currentColor" />
    </svg>
  );
}

// src/assets/icons/index.ts
export { default as MyIcon } from './MyIcon';
```

### C) Conditional Rendering (MANDATORY)

**ALWAYS use the `Conditional` component for show/hide logic:**

```typescript
// CORRECT — Conditional.If standalone (simple show/hide)
<Conditional.If condition={isVisible}>
  <MyComponent />
</Conditional.If>

// CORRECT — Conditional wrapper with If + Else (if/else logic)
<Conditional>
  <Conditional.If condition={isAdmin}>
    <AdminPanel />
  </Conditional.If>
  <Conditional.Else>
    <UserPanel />
  </Conditional.Else>
</Conditional>

// WRONG — Don't use && pattern
{isVisible && <MyComponent />}

// WRONG — Don't use ternary for simple show/hide
{isVisible ? <MyComponent /> : null}

// WRONG — Don't wrap Conditional.If inside <Conditional> when there is no Else
// <Conditional> expects an ARRAY of children (If + Else), single child causes runtime error
<Conditional>
  <Conditional.If condition={isVisible}>  // ERROR: children.forEach is not a function
    <MyComponent />
  </Conditional.If>
</Conditional>
```

**Rules:**

- `<Conditional.If>` works standalone — use it for simple conditional rendering
- `<Conditional>` wrapper is ONLY needed when you have both `<Conditional.If>` and `<Conditional.Else>`
- Never wrap a single `<Conditional.If>` inside `<Conditional>` — it will crash
- UI primitives (`@components/ui`) must NOT import from `@components/shared` — use ternary inside UI atoms if needed

### D) Forms Rules (MANDATORY)

- All forms must use the reusable Form component that uses FormProvider
- Do not manage form state directly in page/view with raw React Hook Form patterns
- Inputs must integrate through the existing form components pattern
- If source code uses RHF directly, refactor to FormProvider-based reusable Form component

### E) API Layer + Handlers (MANDATORY)

All API calls must go through `src/api/handlers/**`.
All endpoints must be declared in `src/api/config/ApiEndpoints.ts`.
Use HttpClient wrapper with full typing.

**ApiEndpoints Pattern (plain strings only):**

```typescript
// CORRECT — Use plain strings
export const ApiEndpoints = {
  USERS: {
    LIST: '/users',
    BY_ID: '/users/:id',
    CREATE: '/users',
  },
} as const;

// WRONG — Don't use function callbacks
EVENTS: {
  INDEX: () => '/calendar/events',  // NO!
}
```

**Handler Standard:**

1. **Define request functions above** the handler object
2. **queryKey must be a string**, not an array
3. Reference functions in the handler, don't inline them

```typescript
import { pathBuilder } from '@utils';

// CORRECT — Define request functions ABOVE the handler
async function getUsersList(params: UsersListParamsDto): Promise<ResultDto<UsersListDto>> {
  return HttpClient.get<ResultDto<UsersListDto>>(ApiEndpoints.USERS.LIST, { params });
}

async function getUserById(id: string): Promise<ResultDto<UserDto>> {
  return HttpClient.get<ResultDto<UserDto>>(pathBuilder(ApiEndpoints.USERS.BY_ID, { id }));
}

async function createUser(payload: UserForCreateDto): Promise<ResultDto<UserDto>> {
  return HttpClient.post<ResultDto<UserDto>>(ApiEndpoints.USERS.CREATE, payload);
}

// CORRECT — queryKey is a STRING, request is a REFERENCE
export const usersHandler = {
  getList: {
    queryKey: 'users/list',
    request: getUsersList,
  },
  getById: {
    queryKey: 'users/detail',
    request: getUserById,
  },
  create: {
    mutationKey: 'users/create',
    request: createUser,
  },
} as const;

// WRONG — Don't use arrays for queryKey
queryKey: ['users', 'list'] as const  // NO!

// WRONG — Don't inline request functions
request: (params) => HttpClient.get(...)  // NO!
```

### F) React Query Hooks

- Queries go in `src/lib/hooks/queries/`
- Mutations go in `src/lib/hooks/mutations/`
- **DO NOT add explicit function return types** — let TypeScript infer from handlers

**Query Pattern:**

```typescript
// CORRECT — Wrap string queryKey in array, no explicit return type
export const useUsersQuery = (enabled = true) => {
  return useQuery({
    queryKey: [usersHandler.getList.queryKey],
    queryFn: () => usersHandler.getList.request(),
    enabled,
  });
};

// CORRECT — For parameterized queries, add params to array
export const useUserByIdQuery = (id: string, enabled = true) => {
  return useQuery({
    queryKey: [usersHandler.getById.queryKey, id],
    queryFn: () => usersHandler.getById.request(id),
    enabled: enabled && !!id,
  });
};

// WRONG — Don't add explicit return types
export const useUsersQuery = (enabled = true): UseQueryResult<...> => { ... }
```

**Mutation Pattern:**

```typescript
// CORRECT — No return type
export const useCreateUserMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [handler.mutationKey],
    mutationFn: (data) => handler.request(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [handler.queryKey] });
    },
  });
};
```

- Use centralized mutationKey
- Invalidate correct queries after success
- Expose wrapper with mutateAsync via custom function
- No duplicated server state inside useState

### React Query defaults

- `staleTime`: 5 minutes
- `gcTime`: 10 minutes
- `retry`: 1
- `refetchOnWindowFocus`: false

### G) Component Architecture

- `pages/` are route-level and can contain feature logic directly
- `views/` are for **reusable** feature components, NOT page wrappers
- **Do NOT create a View just to wrap a page** — put logic in the page itself
- Only create a View when the same UI is reused across multiple pages
- Keep UI primitives in `components/ui/`

```typescript
// CORRECT — Page contains logic directly
function CommunitiesPage() {
  const { data } = useCommunitiesQuery();
  const [isOpen, setIsOpen] = useState(false);
  return <div>...</div>;
}

// WRONG — Don't create a View just to wrap page content
function CommunitiesPage() {
  return <CommunitiesView />;  // NO! Just put the logic in the page
}
```

- Shared composites in `components/shared/`
- Feature-specific pieces in `views/<feature>/...`

**Folder Naming (MANDATORY):**

- All folder names must use **kebab-case** (lowercase with hyphens)

```
views/communities/community-card/    (CORRECT)
views/calendar/event-detail-sheet/   (CORRECT)
views/Communities/CommunityCard/     (WRONG — PascalCase)
```

**View Component Organization:**

- Each view component should be in its own folder with an index.ts:

```
views/
└── communities/
    ├── community-card/
    │   ├── CommunityCard.tsx
    │   └── index.ts              # export { default as CommunityCard } from './CommunityCard'
    ├── community-list/
    │   ├── CommunityList.tsx
    │   └── index.ts
    ├── CommunitiesView.tsx        # Main view (can be at root level)
    └── index.ts                   # export * from './community-card'; etc.
```

### H) Reuse & Documentation

Before creating any new component:

1. **Scan for existing implementations** in `src/components/ui/`, `src/components/shared/`, `src/components/forms/`, `src/components/tables/`, `src/views/`
2. **Prevent duplication** — Reuse or extend existing components
3. **Promote reusable components to shared** if used by more than one view/page

### I) Styling & Accessibility

- Tailwind only (no CSS files, no style tags)
- **Use theme-aware classes for dark mode support:**
  - `bg-background` not `bg-white`
  - `text-foreground` not `text-slate-900`
  - `text-muted-foreground` not `text-slate-500`
  - `border-border` not `border-slate-200`
  - `bg-muted` not `bg-slate-100`
- **Use `cn` utility for conditional classes:**

```typescript
// CORRECT
className={cn('base-class', isActive && 'active-class')}

// WRONG
className={`base-class ${isActive ? 'active-class' : ''}`}
```

- Event handlers named `handle*`
- Add aria attributes and keyboard handling where needed
- Early returns for readability

### J) Date & Time Utilities (MANDATORY)

**Never create custom date/time formatting functions.** Use existing hooks:

- **`useDate`** — For date formatting, week calculations, date comparisons
- **`useTime`** — For time formatting and time-related operations

```typescript
// CORRECT — Use existing hooks
const { formatDate, getWeekDates } = useDate();
const { formatTime } = useTime();

// WRONG — Don't create custom formatters
const formatEventTime = (date: Date) => { ... }
```

Before implementing any date/time logic, check these hooks for existing functionality.
If functionality is missing, **add it to the hook** rather than creating local helpers.

### K) Search & API Debouncing (MANDATORY)

**Always debounce search inputs that trigger API calls.** Use the existing `useDebounce` hook:

```typescript
import { useDebounce } from '@hooks/shared';

// CORRECT — Debounce search input before API call
const [searchQuery, setSearchQuery] = useState('');
const debouncedSearchQuery = useDebounce(searchQuery, 300);

useEffect(() => {
  // API call uses debounced value
  setGlobalFilter(debouncedSearchQuery);
}, [debouncedSearchQuery, setGlobalFilter]);

// WRONG — Direct API call on every keystroke
const handleSearchChange = (query: string) => {
  setGlobalFilter(query); // NO! This triggers API on every keystroke
};
```

**Rules:**

- Default debounce delay: **300ms** for search inputs
- Store the immediate search value in local state for responsive UI
- Use the debounced value for API calls
- Never call API directly on `onChange` for search inputs

---

## Path Aliases (MANDATORY)

Always use these aliases — never use relative imports like `../../../../../`:

```
@api/*          → src/api/*
@components/*   → src/components/*
@hooks/*        → src/lib/hooks/*
@contexts       → src/lib/contexts/index
@constants      → src/lib/constants/index
@utils          → src/lib/utils/index
@hoc            → src/lib/hoc
@app-types      → src/types/index
@routes         → src/routes/index
@pages/*        → src/pages/*
@views/*        → src/views/*
@layouts/*      → src/layouts/*
@validations/*  → src/validations/*
@locales/*      → src/locales/*
@assets/*       → src/assets/*
@app-config     → src/app-config
```

---

## Component Internal Code Order

Inside any component, keep this order with ONE empty line between groups:

```typescript
function MyComponent() {
  // 1. Core hooks (navigate, params, location)
  const navigate = useNavigate();
  const { id } = useParams();

  // 2. Context hooks
  const { theme } = useTheme();

  // 3. Shared utility hooks
  const { toast } = useToast();

  // 4. Mutation/query hooks
  const { data, isLoading } = useUsersQuery();
  const { mutateAsync } = useCreateUserMutation();

  // 5. Component state
  const [isOpen, setIsOpen] = useState(false);

  // 6. Memo/computed values
  const filteredUsers = useMemo(() => data?.filter(...), [data]);

  // 7. Callbacks (handle* prefix)
  const handleSubmit = useCallback(() => {...}, []);
  const handleDelete = useCallback(() => {...}, []);

  // 8. Effects
  useEffect(() => {...}, []);

  // 9. JSX return
  return <div>...</div>;
}
```

---

## State Management Rules

| State Type      | Solution                                   |
| --------------- | ------------------------------------------ |
| Local UI state  | `useState`                                 |
| Server state    | React Query                                |
| Global UI state | Context (Auth, Theme, Products, Bookmarks) |
| Theme           | Context (`useTheme`)                       |
| URL state       | nuqs                                       |

**React Query Rules:**

- Use stable query keys
- Always invalidate queries after mutations
- No duplication between React Query state and useState

---

## Routing

- React Router v6 with `BrowserRouter`
- Dynamic route prefixing via `ALLOWED_PREFIXES`
- Layouts: `MainLayout` (public pages), `DashboardLayout` (admin/operator)
- `AuthGuard` component wraps protected routes
- Role-based access control (8+ roles defined in AuthContext)
- All routes must be constants using `as const`
- Use lazy-loaded pages (`React.lazy`)
- Use nested route structure with layout components

## Authentication

- Basic auth for development
- Auth state managed via `AuthContext`

## i18n

- Locale files: `src/locales/en.json`, `src/locales/ar.json`
- URL-based language detection (`/en/...`, `/ar/...`)
- Use `useAppTranslation(namespace)` hook for translations
- RTL direction set dynamically on `<html>` element for Arabic
- **Never add asterisks (`*`) to translation labels** — the `required` prop on form components (Label, FormInput, FormSelect, etc.) automatically renders the required indicator. Adding asterisks to translations results in duplicate indicators.

---

## K) Backend Integration Rules (MANDATORY)

### DTO Type Definitions

Every BE entity must have a corresponding set of typed DTOs in `src/types/`. Follow this naming convention strictly:

| Suffix            | Purpose                                    | Example                                              |
| ----------------- | ------------------------------------------ | ---------------------------------------------------- |
| `ForReadDto`      | Data returned from GET endpoints           | `UserForReadDto`, `ProductForReadDto`                |
| `ForCreateDto`    | Payload sent to POST endpoints             | `UserForCreateDto`, `ProviderOnboardingForCreateDto` |
| `ForUpdateDto`    | Payload sent to PUT/PATCH endpoints        | `UserForUpdateDto`, `OrderForUpdateDto`              |
| `ListDto`         | Single item shape inside a list response   | `OrderListDto`, `BookmarkListItemDto`                |
| `ListResponseDto` | Full paginated list wrapper                | `BookmarksListResponseDto`, `OrderListResponse`      |
| `ParamsDto`       | Query/filter parameters for list endpoints | `UsersListParamsDto`, `ProductsListParamsDto`        |

**Rules:**

- Every API response must be typed — never use `any` or untyped responses
- Export every new DTO file through the barrel: `src/types/api/index.ts` or `src/types/index.ts`
- Nested sub-objects get their own type with a descriptive name (e.g., `ProductMetadataDto`, `ProviderFinancialDetails`)
- Use `import type` when importing DTOs in components and hooks
- Map BE field names to camelCase in the DTO if the API returns snake_case — keep the FE types idiomatic TypeScript
- Mark truly optional BE fields with `?` — don't make everything optional out of laziness

**Integration checklist for every new BE endpoint:**

1. Add endpoint string to `ApiEndpoints` in `src/api/config/ApiEndpoints.ts`
2. Create or reuse DTOs in `src/types/` (ForReadDto, ForCreateDto, ParamsDto, etc.)
3. Export DTOs through the barrel `index.ts`
4. Create handler in `src/api/handlers/` with typed request functions + handler object
5. Create React Query hook in `src/lib/hooks/queries/` or `src/lib/hooks/mutations/`
6. Wire the hook into the page/view

**Error handling:**

- Type error responses using the existing `ApiError` type from `src/types/ApiError.ts`
- Handle error states in mutation `onError` callbacks with toast notifications
- Never silently swallow errors — always surface them to the user

---

## L) Figma-to-Code Rules (MANDATORY)

### Design Token Usage

- **Never use hardcoded color values** — always use CSS custom property tokens defined in `src/index.css`
- Map Figma color names to the existing token system:

| Figma Token Category | CSS Variable Pattern                                | Tailwind Usage                                    |
| -------------------- | --------------------------------------------------- | ------------------------------------------------- |
| Semantic colors      | `--background`, `--foreground`, `--primary`, etc.   | `bg-background`, `text-foreground`, `bg-primary`  |
| Blue scale           | `--blue-25` through `--blue-950`                    | `bg-blue-500`, `text-blue-700`                    |
| DDA Blue scale       | `--dda-blue-25` through `--dda-blue-950`            | `bg-dda-blue-500`, `text-dda-blue-700`            |
| Gray scale           | `--gray-25` through `--gray-950`                    | `bg-gray-100`, `text-gray-600`                    |
| Error scale          | `--error-25` through `--error-950`                  | `bg-error-500`, `text-error-700`                  |
| Success scale        | `--success-25` through `--success-950`              | `bg-success-500`, `text-success-700`              |
| Warning scale        | `--warning-25` through `--warning-950`              | `bg-warning-500`, `text-warning-700`              |
| Token system         | `--tokens-primary`, `--tokens-accent`, etc.         | `bg-tokens-primary`, `text-tokens-accent-content` |
| Shadows              | `--shadow-xs` through `--shadow-2xl`                | `shadow-xs`, `shadow-md`, `shadow-custom`         |
| Gradients            | `--gradient-custom-1` through `--gradient-custom-5` | `bg-gradient-custom-1`                            |

**If a Figma color does not exist in `src/index.css`:**

1. Add the new CSS custom property to `:root` (light value) AND `.dark` (dark value) in `src/index.css`
2. Register it in the `@theme inline` block so Tailwind can generate utility classes
3. Use oklch format for new colors to match the existing system
4. Name the variable following the existing naming convention (scale-based or semantic)
5. Never leave a color without a dark mode counterpart

**Typography:**

- Use the existing font families: `font-sans` (Inter), `font-serif`, `font-mono`
- Use Tailwind's responsive type scale (`text-sm`, `text-base`, `text-lg`, etc.)
- Match Figma font weights to Tailwind: `font-normal` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700)

**Spacing & Layout:**

- **ALWAYS use Tailwind spacing scale** — convert pixel values by dividing by 4:
  - `24px` → `p-6` (24/4 = 6)
  - `32px` → `gap-8` (32/4 = 8)
  - `16px` → `mt-4` (16/4 = 4)
  - `18px` → `px-4.5` (18/4 = 4.5)
- **NEVER use arbitrary pixel values** like `p-[24px]`, `gap-[32px]`, `mt-[16px]` when a scale value exists
- Only use arbitrary values for truly non-standard measurements that don't divide cleanly (e.g., `max-w-[1018px]` → `max-w-254.5`)
- Use the existing `--radius` token (`rounded-md`, `rounded-lg`, `rounded-2xl`, `rounded-3xl`) for border radius
- Use existing shadow tokens — don't create inline `box-shadow` styles

**Common Tailwind Spacing Conversions:**
| Pixels | Tailwind |
|--------|----------|
| 4px | 1 |
| 8px | 2 |
| 12px | 3 |
| 16px | 4 |
| 18px | 4.5 |
| 20px | 5 |
| 24px | 6 |
| 28px | 7 |
| 32px | 8 |
| 36px | 9 |
| 40px | 10 |
| 48px | 12 |
| 56px | 14 |
| 64px | 16 |
| 80px | 20 |
| 96px | 24 |
| 100px | 25 |
| 120px | 30 |
| 140px | 35 |
| 160px | 40 |
| 180px | 45 |

**Responsive:**

- Use Tailwind breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`
- Custom breakpoint `xs` (425px) is available via `--breakpoint-xs`
- Mobile-first approach: base styles for mobile, then add breakpoint overrides

---

## M) Reusable Component Creation Workflow (MANDATORY)

Every new reusable component (`src/components/shared/`) must go through three phases: **Audit → Build → Verify**. Do NOT skip phases or start coding before the audit is complete.

### Phase 1 — Audit & Variant Discovery

#### Step 1: Search for existing components

Before creating ANY new component, you MUST search:

1. **`src/components/ui/`** — Does a shadcn/ui primitive already cover this?
2. **`src/components/shared/`** — Does a composite component already exist?
3. **`src/components/forms/`** — Is there already a form wrapper for this input type?
4. **`src/components/tables/`** — Is there already a table variant for this?
5. **`src/views/`** — Has another feature already built something similar?

If an existing component covers 80%+ of the need, **extend or compose it** rather than creating a new one.

#### Step 2: Scan ALL consumer pages to build a variant matrix

Before writing a single line, scan **every page and view** that will use this component and document:

| Dimension               | What to collect                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------- |
| **Visual states**       | default, hover, active, focused, disabled, loading, error, empty, selected         |
| **Size variants**       | sm, md, lg, xl — or whatever sizes the designs require                             |
| **Semantic variants**   | primary, secondary, success, danger, warning, info, outline, ghost, flat, elevated |
| **Layout variations**   | horizontal, vertical, compact, expanded, with-icon, without-icon                   |
| **Sub-parts / slots**   | header, content, footer, trigger, actions, icon, title, description, badge         |
| **Responsive behavior** | How does it adapt at sm, md, lg breakpoints? Stack vs inline?                      |
| **RTL behavior**        | Any directional styling that needs `rtl:` mirroring?                               |
| **Dark mode behavior**  | Any colors that need different dark mode treatment beyond standard tokens?         |

**Document this matrix BEFORE writing code.** This prevents mid-build redesigns and ensures the component covers all use cases from day one.

```
// EXAMPLE variant matrix for a StatusBadge component:
// Variants: success, warning, error, info, neutral (from pages: Orders, Requests, Subscriptions)
// Sizes: sm (table cells), md (cards), lg (detail headers) (from pages: OrdersTable, OrderDetail)
// States: default, with-icon, with-dot (from pages: RequestsList has dot, OrderDetail has icon)
// → Decision: Use CVA for variants + sizes, add optional `icon` and `dot` props
```

### Phase 2 — Build with Compound + CVA Pattern

#### Decision tree: What pattern to use?

```
Does the component have 2+ semantic sub-parts (header, content, footer, etc.)?
  YES → Use compound component pattern
  NO  → Is it a simple leaf component?
    YES → Plain FC (e.g., StatusBadge, Loader)
    NO  → Plain FC with children slot

Does the component have 3+ visual variants?
  YES → Use CVA (class-variance-authority) for variant styles
  NO  → Use simple cn() conditionals

Does state need to be shared across 3+ sub-components?
  YES → Add React.createContext inside the compound (see PrimeDialog pattern)
  NO  → Simple composition, no Context needed
```

#### Compound component structure (MANDATORY for `src/components/shared/`)

Follow the exact pattern used by `PrimeDialog`, `PrimeCard`, `ActionPanel`, and `Conditional`:

```typescript
import { type ComponentProps, type FC, type ReactNode } from 'react';
import { cn } from '@utils';

// 1. Sub-component props — always extend from native element or accept className + children
type HeaderProps = ComponentProps<'header'>;
type ContentProps = ComponentProps<'section'>;
type FooterProps = ComponentProps<'footer'>;

// 2. Root props
type MyComponentProps = {
  children: ReactNode;
  className?: string;
};

// 3. Compound type definition
type MyComponentType = FC<MyComponentProps> & {
  Header: FC<HeaderProps>;
  Content: FC<ContentProps>;
  Footer: FC<FooterProps>;
};

// 4. Sub-components — each MUST follow this exact signature
const Header: FC<HeaderProps> = ({ className, children, ...props }) => (
  <header data-slot="my-component-header" className={cn('border-b p-4', className)} {...props}>
    {children}
  </header>
);

const Content: FC<ContentProps> = ({ className, children, ...props }) => (
  <section data-slot="my-component-content" className={cn('p-4', className)} {...props}>
    {children}
  </section>
);

const Footer: FC<FooterProps> = ({ className, children, ...props }) => (
  <footer data-slot="my-component-footer" className={cn('border-t p-4', className)} {...props}>
    {children}
  </footer>
);

// 5. Root component + static property assignment
const MyComponent: MyComponentType = ({ children, className }) => (
  <div data-slot="my-component" className={cn('rounded-lg border bg-background', className)}>
    {children}
  </div>
);

MyComponent.Header = Header;
MyComponent.Content = Content;
MyComponent.Footer = Footer;

export default MyComponent;
```

#### Sub-component signature rules (MANDATORY)

Every sub-component MUST:

- Accept `className?` as a prop
- Use `cn('default-styles', className)` for class merging
- Spread `...props` for native HTML attribute passthrough
- Add `data-slot="component-name-slot-name"` for debugging
- Use semantic HTML elements (`header`, `section`, `footer`, `nav`) when appropriate

```typescript
// CORRECT — Full signature
const Header: FC<HeaderProps> = ({ className, children, ...props }) => (
  <header data-slot="card-header" className={cn('p-4', className)} {...props}>
    {children}
  </header>
);

// WRONG — Missing className, no cn(), no spread, no data-slot
const Header: FC<HeaderProps> = ({ children }) => (
  <div className="p-4">{children}</div>
);
```

#### CVA variant rules

Use CVA when a component has **3+ visual variants** (see `PrimeCard`, `Button` for reference):

```typescript
import { cva, type VariantProps } from 'class-variance-authority';

const badgeVariants = cva(
  // Base styles (shared by all variants)
  'inline-flex items-center rounded-full font-medium',
  {
    variants: {
      variant: {
        success: 'bg-success/10 text-success-700 border-success/20',
        warning: 'bg-warning/10 text-warning-700 border-warning/20',
        error: 'bg-error/10 text-error-700 border-error/20',
        info: 'bg-blue-50 text-blue-700 border-blue/20',
        neutral: 'bg-tokens-neutral text-tokens-secondary-content border-tokens-outline',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
        lg: 'px-3 py-1.5 text-base',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'md',
    },
  },
);

type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants>;
```

**CVA rules:**

- Define base styles as the first argument (shared across all variants)
- Always set `defaultVariants`
- Use semantic token colors (never hardcoded hex values)
- Include disabled states in the base: `disabled:pointer-events-none disabled:opacity-50`
- Include focus styles in the base: `focus-visible:ring-2 focus-visible:ring-tokens-primary focus-visible:ring-offset-2`
- For 1-2 variants, use simple `cn()` conditionals instead of CVA

#### Context inside compound components

Use `React.createContext` ONLY when state must be shared across 3+ sub-components (see `PrimeDialog`, `PrimeSheet` for reference):

```typescript
// CORRECT — Context for shared state (PrimeDialog pattern)
type DialogContextValue = { isLoading: boolean; dialogMode: string; onClose: () => void };
const DialogContext = createContext<DialogContextValue>({} as DialogContextValue);

// Root provides context
const Root: RootType = ({ isLoading, dialogMode, children }) => (
  <DialogContext.Provider value={{ isLoading, dialogMode, onClose }}>
    {children}
  </DialogContext.Provider>
);

// Sub-components consume context
const Actions: FC<ActionsProps> = ({ children, className }) => {
  const { isLoading } = useContext(DialogContext);
  return <footer className={cn('p-4', className)}><LoadingButton loading={isLoading} /></footer>;
};

// WRONG — Context for simple 1-level prop passing
// Just pass the prop directly instead
```

### Phase 3 — Quality Checklist (before export)

Before exporting any new reusable component, verify ALL of the following:

#### 1. Accessibility

- [ ] Interactive elements have `aria-label` or visible label text
- [ ] Keyboard navigation works (`Tab`, `Enter`, `Escape` where appropriate)
- [ ] Focus ring visible: `focus-visible:ring-2 focus-visible:ring-tokens-primary focus-visible:ring-offset-2`
- [ ] Disabled state: `disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50`
- [ ] If wrapping a Radix primitive, delegate ARIA/focus/keyboard to Radix

#### 2. Theme & Dark Mode

- [ ] **ZERO hardcoded colors** — only semantic tokens (`bg-background`, `text-foreground`, `border-border`, `bg-tokens-primary`, etc.)
- [ ] Every color works in both light and dark mode
- [ ] Use `bg-background` not `bg-white`, `text-foreground` not `text-slate-900`
- [ ] Verify in dark mode that text is readable against its background

#### 3. RTL Support

- [ ] Directional styles use `rtl:` prefix (e.g., `rounded-l-full rtl:rounded-l-none rtl:rounded-r-full`)
- [ ] Flex layouts that need mirroring use `rtl:flex-row-reverse` or rely on `dir="rtl"` on parent
- [ ] Icons that have directional meaning (arrows, chevrons) flip in RTL

#### 4. Responsive

- [ ] Mobile-first: base styles target mobile, breakpoint overrides for larger screens
- [ ] Use Tailwind breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`
- [ ] Stack vertically on mobile, go horizontal on desktop: `flex flex-col lg:flex-row`
- [ ] Padding/gaps adjust: `px-3 py-4 md:px-6 md:py-6`

#### 5. Component Size

- [ ] Single responsibility — one component does one thing
- [ ] If JSX exceeds ~150 lines, break into sub-components
- [ ] Extract repeated JSX blocks (3+ usages) into their own component
- [ ] Prefer composition (children/slots) over configuration (many boolean props)

#### 6. forwardRef

- Use `forwardRef` ONLY when the consumer needs direct DOM access (inputs, buttons, trigger elements)
- Skip `forwardRef` for container/layout components (cards, panels, sections)
- When using forwardRef, always set `displayName`:

```typescript
const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn('...', className)} {...props} />
));
Input.displayName = 'Input';
```

#### 7. Export & Barrel

- Default export from the component file
- Barrel re-export from `index.ts`:

```typescript
// src/components/shared/my-component/index.ts
export { default as MyComponent } from './MyComponent';

// src/components/shared/index.ts
export * from './my-component';
```

### When NOT to use compound pattern

- One-off view-specific components that won't be reused
- Simple leaf components with no sub-parts (e.g., a badge, a status dot, a loader)
- Components in `src/components/ui/` (these follow shadcn/ui conventions instead)

---

## Hard Prohibitions (DO NOT)

- Use `any` or unsafe casting
- Import UI components from individual files (use barrel `@components/ui`)
- Import shared components from individual files (use barrel `@components/shared`)
- Use `interface` when `type` works
- Generate relative imports for cross-module code
- Mix import groups
- Put business logic inside UI components
- Create folder structures not defined in the architecture
- Skip type definitions
- Generate untyped React Query mutations/queries
- Add explicit return types to React Query hooks (let TypeScript infer)
- Add new dependencies without explicit instruction
- Bypass ESLint/Prettier rules
- Use hardcoded colors (`bg-white`, `text-slate-900`) instead of theme tokens
- Use function callbacks in ApiEndpoints (use plain strings + pathBuilder)
- Use `condition && <Component />` pattern (use Conditional component)
- Create custom date/time formatters (use useDate/useTime hooks)
- Use raw `string` type for status/type fields (use enums or type literals)
- Put feature-specific Zod schemas in `src/types/` (put in `views/<feature>/`)
- Use PascalCase for folder names (use kebab-case: `community-card/` not `CommunityCard/`)
- Create utility functions for simple mappings (import icons directly where needed)
- Use arrays for handler queryKey (use strings: `'users/list'` not `['users', 'list']`)
- Inline request functions in handlers (define above and reference)
- Create View components just to wrap page content (put logic in page directly)
- Use untyped API responses — every endpoint must have DTOs
- Skip the DTO naming convention (`ForReadDto`, `ForCreateDto`, `ForUpdateDto`, `ListDto`, `ParamsDto`)
- Use hardcoded hex/rgb color values — use CSS custom property tokens
- Add a Figma color without defining both light and dark mode values in `src/index.css`
- Use arbitrary Tailwind pixel values (`p-[24px]`, `gap-[32px]`, `mt-[16px]`) — always convert to scale values by dividing by 4 (e.g., `p-6`, `gap-8`, `mt-4`)
- Create a new component without first checking `ui/`, `shared/`, `forms/`, `tables/`
- Build large monolithic components — break into sub-components at ~150 lines of JSX
- Create shared components without the compound pattern (unless it's a simple leaf component)
- Skip the Phase 1 variant audit — always scan ALL consumer pages before building a reusable component
- Create sub-components without `className?` prop, `cn()` merging, `...props` spread, and `data-slot` attribute
- Use CVA for components with fewer than 3 variants (use simple `cn()` conditionals instead)
- Use `React.createContext` in compound components when simple prop passing would suffice (Context only when 3+ sub-components share state)
- Ship a reusable component without verifying accessibility (focus ring, disabled state, ARIA), dark mode, and RTL
- Silently swallow API errors — always surface them via toast or error UI
- Inline SVG icons in components — move them to `src/assets/icons/` with proper export through barrel
- Import custom icons from individual files — always import from `@assets/icons` barrel
- Add asterisks (`*`) to translation labels — use `required` prop on form components instead
- Add `Co-Authored-By` lines in git commit messages
- Use separator/divider comments (`// -----------`, `// ===========`, `// ── Name ──`) — code should be self-organizing without visual dividers

---

## Git Workflow Rules (MANDATORY)

### Branch Naming

- Every branch must include the Jira ticket number
- Format: `<type>/<ticket>-<short-description>` (kebab-case)
- Types: `feature`, `fix`, `refactor`, `chore`, `hotfix`

```bash
# CORRECT
feature/DM-210-add-provider-dashboard
fix/DM-199-consumer-profile-link
refactor/DM-150-cleanup-auth-flow

# WRONG
fix/consumer-profile-link          # Missing ticket number
feature/DM-210                     # Missing description
Feature/DM-210-AddDashboard        # PascalCase
```

- For multiple related tickets, use the primary ticket number
- If no Jira ticket exists, use `chore/no-ticket-<description>`

### Commit Messages

- Every commit message must start with the Jira ticket number
- Format: `<TICKET>: <imperative description>`
- Keep the subject line under 72 characters
- Add a blank line and body for context when the change is non-trivial

```bash
# CORRECT
DM-136: Rename Organization Type to Entity Type
DM-200: Fix private sector registration redirect to login

# CORRECT — with body for complex changes
DM-200: Fix private sector registration redirect to login

The SignupBusiness route path was empty, causing navigation to fail.
Fixed route path, added router entry, and set accountType in context.

# WRONG
Fix login bug                      # Missing ticket number
DM-200 - fixed the redirect       # Use colon, not dash; use imperative mood
DM-200: Fixed the redirect        # Use imperative mood ("Fix" not "Fixed")
```

- Use imperative mood: "Fix", "Add", "Update", "Remove", "Refactor" — not past tense
- Do NOT add `Co-Authored-By` lines
- One logical change per commit — don't mix unrelated fixes

### Pull Requests

- PR title must include the Jira ticket number(s): `<TICKET>: <short title>`
- PR body must follow this structure:

```markdown
## Summary

- Brief description of what this PR does and why
- List the key changes (1-5 bullet points)

## Jira Ticket(s)

- [DM-XXX](https://your-domain.atlassian.net/browse/DM-XXX)

## Changes

- Detailed list of files/areas changed and what was done

## Testing

- Steps to verify the changes work correctly
- Edge cases considered

## Screenshots (if UI changes)

- Before/after screenshots when applicable
```

- Keep PR titles under 72 characters
- Link all related Jira tickets in the body
- If a PR covers multiple tickets, list all of them
- Add screenshots for any UI-related changes
- PRs should be scoped — avoid giant PRs mixing unrelated features

---

## Common Gotchas

- Build requires `tsc -b` to pass before Vite bundles — fix all type errors first
- The production base path (`/`) differs from dev (`/`); asset paths must work in both
- OData filter builder is used for complex query filtering on list endpoints
- Several ESLint rules are intentionally disabled: `no-explicit-any`, `no-unused-vars`, `no-empty-object-type`, `no-unused-expressions`
- No test framework is currently configured
