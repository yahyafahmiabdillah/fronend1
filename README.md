# ClientPulse — SaaS Project & Client Management Dashboard

ClientPulse is a single-screen operations dashboard for small digital studios and agencies. It brings project status, priority, progress, contract value in Rupiah, and deadlines together so a project manager can spot at-risk work in seconds — not after digging through a CRM. The interface is in Indonesian, the data is deliberately labelled as demo data, and everything runs locally in the browser with no backend.

| Resource | Link |
| --- | --- |
| Live Demo | [Add your deployed URL](https://your-deployment-url.example.com) |
| Preview Screenshot | [Add a screenshot](docs/images/dashboard-preview.png) |

> Replace the two placeholder links above with your real deployment URL and screenshot path before publishing. See [DESIGN.md](DESIGN.md) for the visual system and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the technical architecture.

## Key Features

- **Complete project CRUD** — create, edit, and delete projects through accessible dialogs; change a project's status directly from the list with an inline status selector. Deletion asks for confirmation and names the project to prevent misclicks.
- **Automatic KPI cards** — total projects, active projects, completed projects, and total contract value in IDR are recalculated from the live project state, with review counts and portfolio percentages as supporting context.
- **Instant search and status tabs** — search across project name, client, category, and description; switch between `Semua`, `In Progress`, `Review`, and `Completed` tabs with live per-status counters; refine further with priority and category filters.
- **Sorting** — order the visible list by `Terbaru`, `Budget tertinggi`, or `Deadline terdekat` from the header dropdown.
- **`localStorage` persistence and demo reset** — changes are stored under `clientpulse:projects:v1` and stay in sync across browser tabs. **Reset Demo Data** restores the original six synthetic projects after confirmation.
- **CSV report export** — **Export CSV** downloads exactly the projects currently visible. Fields are double-quoted, UTF-8 BOM is included, formula-like values are guarded, and the CSV is generated entirely on the client.
- **Toast notifications** — a polite, auto-dismissing notification confirms every add, update, delete, reset, and CSV export.
- **Dark / Light Mode** — the header toggle saves the choice to `localStorage` and applies it before first paint, so there is no theme flash on reload.
- **Adaptive and accessible UI** — a structured table on desktop becomes stacked project cards on mobile; dialogs trap focus, respond to `Escape`, and restore focus on close; motion respects `prefers-reduced-motion`.

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | **Next.js 16** — App Router, React 19, Server/Client Components |
| Language | **TypeScript** (strict mode) |
| Styling | **Tailwind CSS 4** with token-driven `@theme` variables |
| Icons | **Lucide React** |
| Fonts | **Plus Jakarta Sans**, **Inter**, **JetBrains Mono** via `next/font/google` |
| State | `useSyncExternalStore` over a small external store backed by `localStorage` |
| Design system | Custom tokens and component rules in [DESIGN.md](DESIGN.md) |

## Project Structure

```text
.
├── PRODUCT.md              # Product context, users, constraints
├── DESIGN.md               # Design system: tokens, typography, components
├── docs/
│   └── ARCHITECTURE.md     # Data flow, domain model, token reference
├── src/
│   ├── app/
│   │   ├── globals.css     # Design tokens, base styles, `figure` utility
│   │   ├── layout.tsx      # Fonts, metadata, pre-paint theme script
│   │   └── page.tsx        # Dashboard composition, filters, modals, toasts
│   ├── components/
│   │   ├── StatsCards.tsx          # Four automatically calculated KPI cards
│   │   ├── ProjectList.tsx         # Responsive table / card list and empty state
│   │   ├── ProjectModal.tsx        # Add / edit form with validation and slider
│   │   ├── DeleteConfirmModal.tsx  # Destructive-action confirmation
│   │   ├── ModalShell.tsx          # Shared overlay, focus trap, Escape handling
│   │   └── Toast.tsx               # Three-second success notifications
│   ├── data/
│   │   └── mockProjects.ts # Six deterministic demo projects
│   ├── hooks/
│   │   └── useProjects.ts  # Shared CRUD store and `localStorage` persistence
│   ├── lib/
│   │   ├── exportCsv.ts    # CSV serialization and client-side download
│   │   └── format.ts       # Locale-independent Rupiah formatter
│   └── types/
│       └── project.ts      # Domain model, filters, sort options, constants
```

- **`src/app`** — routes, global styles, and the root layout that boots the saved theme.
- **`src/components`** — every interactive UI piece of the dashboard.
- **`src/hooks`** — the single shared project-state hook.
- **`src/data`** — static demo seed data, free of `Date.now()` and `Math.random()` for stable hydration.
- **`src/types`** — the single source of truth for project fields, statuses, priorities, categories, filters, and sort options.
- **`src/lib`** — small pure helpers for formatting and CSV export.

## Getting Started

Requirements: Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/yahyafahmiabdillah/fronend1.git
cd fronend1
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Engineering Highlights

### Hydration-safe `localStorage` state

`useProjects` uses `useSyncExternalStore` with three snapshots: `getServerSnapshot` always returns a stable demo array, `getSnapshot` lazily reads and validates `localStorage`, and `subscribe` listens for cross-tab `storage` events. Server and hydration renders therefore produce identical markup; real saved data is adopted only after mount. Every mutation writes the new array and notifies subscribers in one atomic step, and an `isHydrated` flag lets UI wait for the real data without a hydration mismatch. The theme script in `src/app/layout.tsx` runs before first paint for the same reason.

### Structured form validation

`ProjectModal` owns a typed `FormErrors` object and validates on submit: empty project name, empty client name, a budget of zero or less, and a missing deadline each produce a field-level message. Inputs expose `aria-invalid` and `aria-describedby`, errors name both the problem and the fix, and any edit clears that field's error. The modal works in both create and edit modes and shares `ModalShell` for focus trapping and keyboard dismissal.

### Tabular monospace figures

Money, percentages, dates, counts, and IDs all use the `figure` utility (JetBrains Mono with `tabular-nums slashed-zero`) while labels stay in Inter. `formatIDR` performs manual thousands grouping instead of relying on ICU locale output, so a value such as `Rp855.000.000` renders identically on the server and in the browser.

## Data Note

All six projects are synthetic and exist only to demonstrate the product. Nothing is sent to a server: edits stay in the browser's `localStorage`, and the only export is a CSV generated on the client. See [PRODUCT.md](PRODUCT.md) for the full product constraints.
