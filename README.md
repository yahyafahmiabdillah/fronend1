# ClientPulse

A focused operations dashboard for small digital studios and agencies. ClientPulse brings project status, priority, progress, contract value, and deadlines into a single scan-friendly screen, so a project manager can decide in seconds which work needs attention today. It is a portfolio project: all six seeded records are clearly labelled demo data, with no backend, authentication, or real client information.

## Features

- **Live KPI summary** — total projects, active projects, completed projects, and total contract value in Indonesian Rupiah, all derived from the current project state.
- **Project management** — create, edit, delete, and change a project's status directly from the list; progress is editable with a 0–100% slider.
- **Instant filtering and sorting** — search by project name, client, category, or description; filter by status, priority, and category; sort by newest, highest budget, or nearest deadline.
- **Status tabs with live counts** — see how many projects sit in each status before you narrow the list.
- **CSV export** — download exactly the projects currently visible, with quoted fields, UTF-8 BOM, and spreadsheet-formula guarding.
- **Light and dark themes** — toggle from the header; the preference is saved to `localStorage` and applied before first paint to avoid a flash.
- **Adaptive layout** — a structured data table on desktop and stacked project cards on mobile.
- **Accessible interactions** — keyboard focus states, labelled controls, focus-trapped dialogs, `Escape` to close, polite toast announcements, and reduced-motion support.

## Tech Stack

- **Next.js 16 (App Router)** with React 19 and TypeScript
- **Tailwind CSS 4** with a token-driven theme in `src/app/globals.css`
- **Lucide React** for the icon system
- **Plus Jakarta Sans, Inter, and JetBrains Mono** via `next/font`
- **localStorage** for client-side persistence, read through `useSyncExternalStore`

Project state lives in one shared external store, so every component sees the same data and changes from another browser tab stay in sync.

## Folder Structure

```text
.
├── PRODUCT.md            # Product context and constraints
├── DESIGN.md             # Design system, tokens, and component rules
├── src/
│   ├── app/
│   │   ├── globals.css   # Design tokens, base styles, utilities
│   │   ├── layout.tsx    # Fonts, metadata, theme bootstrap script
│   │   └── page.tsx      # Dashboard composition and app state
│   ├── components/
│   │   ├── DeleteConfirmModal.tsx
│   │   ├── ModalShell.tsx
│   │   ├── ProjectList.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── StatsCards.tsx
│   │   └── Toast.tsx
│   ├── data/
│   │   └── mockProjects.ts
│   ├── hooks/
│   │   └── useProjects.ts
│   ├── lib/
│   │   ├── exportCsv.ts
│   │   └── format.ts
│   └── types/
│       └── project.ts
```

## Getting Started

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |

## Data and Persistence

The app starts with six synthetic demo projects. Any edits are stored in the browser under `clientpulse:projects:v1`, and the theme preference under `clientpulse:theme`. **Reset Demo Data** restores the original six records and clears local changes. No data leaves the browser; CSV export is generated entirely on the client.
