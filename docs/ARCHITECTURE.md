# ClientPulse — Architecture

This document describes how project data flows through ClientPulse, the TypeScript domain model, and the design tokens that keep both themes consistent. It reflects the code in `src/` and the system documented in [DESIGN.md](../DESIGN.md).

## 1. Data Flow Overview

All project state lives in one shared external store created in `src/hooks/useProjects.ts`. Every component that calls `useProjects()` sees the same snapshot, and mutations update the snapshot and `localStorage` atomically.

```mermaid
flowchart TD
    UI["src/app/page.tsx + components"] -->|"add / update / delete / status / reset"| Hook["useProjects()"]
    Hook --> Write["writeProjects(next)"]
    Write --> LS[("localStorage: clientpulse:projects:v1")]
    Write --> Emit["emitChange() → listeners"]
    Emit --> UI
    LS -->|"storage event from another tab"| Store["clientSnapshot = null"]
    Store --> UI
    UI -->|"getSnapshot / getServerSnapshot"| Hook
```

### Snapshot strategy

| Snapshot | Source | Used when |
| --- | --- | --- |
| `getServerSnapshot()` | `SERVER_SNAPSHOT` — a stable copy of `createDemoProjects()` | Server render and hydration |
| `getSnapshot()` | `readStoredProjects()` lazily, falling back to `SERVER_SNAPSHOT` | After mount, on every client read |
| `isHydrated` | `getHydratedServerSnapshot()` → `false`, `getHydratedSnapshot()` → `true` | Lets UI distinguish the hydration pass from the live client pass |

`readStoredProjects()` validates every stored entry with `isProject()`: enum membership is checked against `PROJECT_STATUSES`, `PROJECT_PRIORITIES`, and `PROJECT_CATEGORIES`; budget must be a finite non-negative number; deadline must match `YYYY-MM-DD`; progress must be an integer from 0 to 100; and `createdAt` must be parseable. Corrupt entries are discarded. Both the versioned envelope `{ version, projects }` and a legacy raw array are accepted.

### Filtering and presentation

`src/app/page.tsx` keeps `ProjectFilters` in local state and derives `visibleProjects` in a `useMemo`:

1. Match `search` against `name`, `clientName`, `category`, and `description`.
2. Apply the `status`, `priority`, and `category` filters; the sentinel value `"All"` means no filter.
3. Sort with `newest` (by `createdAt`), `budget-desc` (budget, then newest), or `deadline-asc` (deadline, then newest).

`StatsCards` calculates KPIs from the unfiltered `projects` array, while `ProjectList`, CSV export, and the "x of y projects shown" line use `visibleProjects`.

## 2. CRUD Flow in `useProjects`

`UseProjectsResult` exposes `projects`, `isHydrated`, and five actions.

| Action | Signature | Behavior |
| --- | --- | --- |
| Create | `addProject(input: ProjectInput): Project` | Generates an ID with `crypto.randomUUID()` (fallback: timestamp + random), sets `createdAt = new Date().toISOString()`, sanitizes budget and progress, prepends the project, then calls `writeProjects`. |
| Read | `projects: Project[]` | Returned from `useSyncExternalStore`; changes from other tabs trigger a fresh read via the `storage` event. |
| Update | `updateProject(id: string, patch: ProjectPatch): void` | Maps over the snapshot and applies `applyPatch` to the matching project. `applyPatch` overwrites `id` and `createdAt` last so identity cannot change at runtime, then re-sanitizes budget and progress. |
| Status change | `updateProjectStatus(id: string, status: ProjectStatus): void` | Maps over the snapshot and replaces only `status`; used by the inline selector in `ProjectList`. |
| Delete | `deleteProject(id: string): void` | Filters the project out of the snapshot and persists the result. |
| Reset | `resetToDemo(): void` | Replaces all projects with a fresh `createDemoProjects()` copy. |

Supporting helpers: `sanitizeBudget()` rounds and clamps to `>= 0`; `clampProgress()` rounds and clamps to `0–100`; `writeProjects()` stores `{ version: 1, projects }` under `PROJECTS_STORAGE_KEY`, emits to subscribers, and warns once if `localStorage` is unavailable so the app keeps working for the current session.

### UI to action mapping

| UI element | Hook action |
| --- | --- |
| `ProjectModal` add mode | `addProject` |
| `ProjectModal` edit mode | `updateProject` |
| `DeleteConfirmModal` | `deleteProject` |
| `ProjectList` status selector | `updateProjectStatus` |
| Header "Reset demo data" | `resetToDemo` |
| Header "Export CSV" | `buildProjectsCsv` / `downloadProjectsCsv` in `src/lib/exportCsv.ts` |
| Header theme toggle | Switches the `dark` class on `<html>` and saves `clientpulse:theme` |

Every successful action calls `showToast` in `src/app/page.tsx`; `Toast` removes itself after 3000 ms.

## 3. Domain Model (`src/types/project.ts`)

### `Project`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Unique identifier created on the client (UUID). |
| `name` | `string` | Project name. |
| `clientName` | `string` | Client name. |
| `category` | `ProjectCategory` | `Web App`, `Mobile App`, `UI/UX Design`, `API Integration`. |
| `status` | `ProjectStatus` | `In Progress`, `Review`, `Completed`. |
| `priority` | `ProjectPriority` | `Low`, `Medium`, `High`. |
| `budget` | `number` | Integer Rupiah amount, never a formatted string. |
| `deadline` | `string` | Calendar date `YYYY-MM-DD`, no timezone. |
| `progress` | `number` | Integer percentage from 0 to 100. |
| `description` | `string` | Free-text scope summary. |
| `createdAt` | `string` | Full ISO 8601 timestamp used for "newest" sorting. |

### Related types and constants

- `ProjectInput = Omit<Project, "id" | "createdAt">` — form payload; the hook supplies identity and creation time.
- `ProjectPatch = Partial<ProjectInput>` — partial update; `id` and `createdAt` are intentionally not patchable.
- `ProjectFilters` — `search`, `status`, `priority`, `category`, `sort`; defaults come from `DEFAULT_PROJECT_FILTERS` (`""`, `"All"`, `"All"`, `"All"`, `"newest"`).
- `SortOption` — `newest`, `budget-desc`, `deadline-asc`; Indonesian labels are in `SORT_OPTION_LABELS`.
- `ProjectStatusFilter`, `ProjectPriorityFilter`, `ProjectCategoryFilter` — the corresponding union with the `"All"` sentinel.
- `PROJECT_STATUSES`, `PROJECT_PRIORITIES`, `PROJECT_CATEGORIES`, `SORT_OPTIONS` — readonly tuple constants, also used to validate stored data.

## 4. Design Tokens

Tokens are defined once in `src/app/globals.css` and documented in `DESIGN.md`. Components reference them through Tailwind utilities such as `bg-surface`, `text-muted`, `border-border-strong`, and `shadow-modal`; no component hard-codes a theme colour.

### Colour pairs (light / dark)

| Role | Light | Dark |
| --- | --- | --- |
| `background` | `#F6F4EF` | `#0E1316` |
| `surface` | `#FFFDF9` | `#141A1E` |
| `surface-raised` | `#FFFFFF` | `#1A2227` |
| `surface-sunken` | `#EDEAE3` | `#0A0F12` |
| `foreground` | `#171A19` | `#E7EBE8` |
| `muted` / `subtle` | `#5B625E` / `#626A65` | `#9BA6A3` / `#7E8A87` |
| `border` / `border-strong` | `#DDD8CE` / `#7A817C` | `#273137` / `#5A6870` |
| `accent` / `accent-hover` | `#2B3FE4` / `#1F31C7` | `#97A3FF` / `#B0B9FF` |
| `accent-foreground` | `#FFFFFF` | `#0F1430` |
| `accent-soft` / `accent-soft-foreground` | `#E9EBFF` / `#1F2AA8` | `#1B2350` / `#B9C2FF` |
| `focus-ring` | `#2B3FE4` | `#97A3FF` |
| `rail` / `rail-active` | `#151A1C` / `#232B3B` | `#0A0F12` / `#161D22` |
| `rail-foreground` / `rail-muted` / `rail-accent` | `#E9EAE4` / `#A9B0AB` / `#C9CEFF` | `#E7EBE8` / `#8E9A97` / `#97A3FF` |
| `status-progress` / soft | `#0B5FC7` / `#E7F0FB` | `#7DB6FF` / `#122639` |
| `status-review` / soft | `#8A5A00` / `#FBEFD5` | `#F2C063` / `#2A2110` |
| `status-completed` / soft | `#177245` / `#E4F2EA` | `#74D3A0` / `#10281D` |
| `priority-low` / soft | `#556069` / `#EEF0F2` | `#A6B2BC` / `#1B242B` |
| `priority-medium` / soft | `#8A5A00` / `#FBEFD5` | `#F2C063` / `#2A2110` |
| `priority-high` / soft | `#AE2012` / `#FBE9E7` | `#FF9B8C` / `#2E1714` |
| `danger` / `success` / `selection` | `#AE2012` / `#177245` / `#DFE3FF` | `#FF9B8C` / `#74D3A0` / `#2A3470` |

Status and priority always ship with a label and a shape (dot or ascending bars); colour is never the only channel.

### Typography

| Role | Family | Size / weight | Other |
| --- | --- | --- | --- |
| Display | Plus Jakarta Sans | 48px / 700 | Line height 1.05, tracking −0.03em; renders at 36px below `lg` |
| Headline | Plus Jakarta Sans | 28px / 600 | Line height 1.15, tracking −0.02em |
| Title | Plus Jakarta Sans | 18px / 600 | Line height 1.3, tracking −0.01em |
| Body | Inter | 15px / 400 | Line height 1.55 |
| Label | Inter | 12px / 600 | Uppercase, tracking 0.08em |
| Figure | JetBrains Mono | 20px / 500 | Tracking −0.02em, `tnum` + slashed zero |

`src/app/layout.tsx` exposes the families as `--font-plus-jakarta`, `--font-inter`, and `--font-jetbrains-mono`; Tailwind consumes them as `font-heading`, `font-sans`, and `font-mono`. The custom `figure` utility applies the mono family with tabular figures, and `micro-label` applies the uppercase label treatment.

### Shape, spacing, and elevation

- Radii: `xs` 2px, `sm` 4px, `md` 8px, `lg` 12px, `xl` 16px, `full` 999px.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px.
- Depth is border-first: panels use a 1px border and no shadow; overlays use `shadow-overlay`, dialogs use `shadow-modal`.
- Motion durations: 120ms hover/press, 180ms state change, 260ms overlays, with `cubic-bezier(0.2, 0.8, 0.2, 1)`.

## 5. Persistence Keys

| Key | Value | Owner |
| --- | --- | --- |
| `clientpulse:projects:v1` | `{ version: 1, projects: Project[] }` | `useProjects` |
| `clientpulse:theme` | `"light"` or `"dark"` | Theme toggle in `src/app/page.tsx`, read by the script in `src/app/layout.tsx` |
