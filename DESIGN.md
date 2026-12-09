---
name: ClientPulse
description: Operate-mode project and client management dashboard for small digital studios.
colors:
  background: "#F6F4EF"
  surface: "#FFFDF9"
  surface-raised: "#FFFFFF"
  surface-sunken: "#EDEAE3"
  foreground: "#171A19"
  muted: "#5B625E"
  subtle: "#626A65"
  border: "#DDD8CE"
  border-strong: "#7A817C"
  accent: "#2B3FE4"
  accent-hover: "#1F31C7"
  accent-foreground: "#FFFFFF"
  accent-soft: "#E9EBFF"
  accent-soft-foreground: "#1F2AA8"
  focus-ring: "#2B3FE4"
  rail: "#151A1C"
  rail-active: "#232B3B"
  rail-foreground: "#E9EAE4"
  rail-muted: "#A9B0AB"
  rail-accent: "#C9CEFF"
  status-progress: "#0B5FC7"
  status-progress-soft: "#E7F0FB"
  status-review: "#8A5A00"
  status-review-soft: "#FBEFD5"
  status-completed: "#177245"
  status-completed-soft: "#E4F2EA"
  priority-low: "#556069"
  priority-low-soft: "#EEF0F2"
  priority-medium: "#8A5A00"
  priority-medium-soft: "#FBEFD5"
  priority-high: "#AE2012"
  priority-high-soft: "#FBE9E7"
  danger: "#AE2012"
  success: "#177245"
  selection: "#DFE3FF"
  background-dark: "#0E1316"
  surface-dark: "#141A1E"
  surface-raised-dark: "#1A2227"
  surface-sunken-dark: "#0A0F12"
  foreground-dark: "#E7EBE8"
  muted-dark: "#9BA6A3"
  subtle-dark: "#7E8A87"
  border-dark: "#273137"
  border-strong-dark: "#5A6870"
  accent-dark: "#97A3FF"
  accent-hover-dark: "#B0B9FF"
  accent-foreground-dark: "#0F1430"
  accent-soft-dark: "#1B2350"
  accent-soft-foreground-dark: "#B9C2FF"
  focus-ring-dark: "#97A3FF"
  rail-dark: "#0A0F12"
  rail-active-dark: "#161D22"
  rail-foreground-dark: "#E7EBE8"
  rail-muted-dark: "#8E9A97"
  rail-accent-dark: "#97A3FF"
  status-progress-dark: "#7DB6FF"
  status-progress-soft-dark: "#122639"
  status-review-dark: "#F2C063"
  status-review-soft-dark: "#2A2110"
  status-completed-dark: "#74D3A0"
  status-completed-soft-dark: "#10281D"
  priority-low-dark: "#A6B2BC"
  priority-low-soft-dark: "#1B242B"
  priority-medium-dark: "#F2C063"
  priority-medium-soft-dark: "#2A2110"
  priority-high-dark: "#FF9B8C"
  priority-high-soft-dark: "#2E1714"
  danger-dark: "#FF9B8C"
  success-dark: "#74D3A0"
  selection-dark: "#2A3470"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
  figure:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
    fontFeature: "tnum, zero"
rounded:
  xs: "2px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "16": "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "9px 15px"
    height: "40px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
    height: "40px"
  tag-status-progress:
    backgroundColor: "{colors.status-progress-soft}"
    textColor: "{colors.status-progress}"
    rounded: "{rounded.sm}"
    padding: "3px 9px"
  card-project:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "20px"
  nav-item-active:
    backgroundColor: "{colors.rail-active}"
    textColor: "{colors.rail-foreground}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
    height: "44px"
---

# Design System: ClientPulse

## Overview

**Creative North Star: "The Signal Ledger"**

ClientPulse is an operating desk, not a showcase. Its visual world borrows from two things a studio keeps close: a project ledger that is filled in by hand and a signal board that shows, at a glance, where attention is needed. The result is a warm paper ground, a deep ink navigation rail, hairline rules, and figures aligned like a financial statement. Density is deliberate: the screen should feel measured rather than empty, but every row still has room to breathe.

The system is built for repeat visits, not first impressions. Someone should be able to land on the dashboard at 9 a.m., see which project is late, and know what to do before noticing the styling. That is why the accent is rare and the status colours are treated as data. Expression lives in the precision: the exact weight shift between a project name and its client, the monospaced budget that lines up down a column, the one-pixel rule that separates a header from its rows.

The signature move is the **signal trace**: a 2px stepped polyline that rises in three beats and ends in a small square node. It marks the active project and the active navigation item, and it can carry an empty-state message. It never becomes wallpaper, a chart decoration, or a background pattern.

**Key Characteristics:**
- Warm stone light mode; quiet slate dark mode.
- Ultramarine signal accent reserved for action, selection, and focus.
- Ink-coloured navigation rail; warm paper content surface.
- Three type voices: Jakarta for headings, Inter for interface, JetBrains Mono for figures.
- Border-first depth with shadows only on overlays.
- Compact 8-point rhythm, tabular numbers, and status encoded by label plus shape.

## Colors

The palette is a restrained warm neutral field interrupted by one confident ultramarine signal and a small, disciplined set of semantic hues. Accent colour is a tool, not an atmosphere.

### Primary

- **Signal Ultramarine** (`accent`): primary buttons, active navigation, selected rows, links, and focus rings. It is the only colour allowed to mean "this is the next action".
- **Signal Ultramarine Active** (`accent-hover`): hovered and pressed accent surfaces. It darkens in light mode and brightens in dark mode rather than glowing.
- **Signal Wash** (`accent-soft`): selected-row and quiet callout background. Text on it uses `accent-soft-foreground`, never plain `accent`.

### Secondary

- **Ink Rail** (`rail`): the fixed navigation shell in light mode. It is a structural colour, not a content background.
- **Ink Rail Active** (`rail-active`): the raised block behind the current navigation item.
- **Rail Text / Rail Muted** (`rail-foreground`, `rail-muted`): navigation labels and supporting metadata.

### Tertiary

Status and priority hues exist only to classify work. They are never used for primary actions, links, or decorative fills.

- **Progress Blue** (`status-progress`): projects that are moving.
- **Review Ochre** (`status-review`): projects waiting for feedback or approval.
- **Completed Green** (`status-completed`): delivered work.
- **Priority Neutral / Priority Ochre / Priority Red** (`priority-low`, `priority-medium`, `priority-high`): the three risk levels.

### Neutral

- **Warm Stone** (`background`): the light-mode page ground. It is warmer and darker than the content surface so cards sit forward without shadows.
- **Paper Surface** (`surface`): cards, tables, and content panels.
- **Raised Paper** (`surface-raised`): menus, dialogs, and the rare surface that must sit above the page.
- **Sunken Stone** (`surface-sunken`): table headers, progress tracks, input wells, and quiet grouping bands.
- **Ledger Ink** (`foreground`): primary text and icons.
- **Muted Ink** (`muted`): secondary text, client names, and supporting metadata.
- **Faint Ink** (`subtle`): placeholders and the least important metadata; still meets 4.5:1 for normal text.
- **Hairline** (`border`): decorative separation between surfaces.
- **Control Line** (`border-strong`): boundaries of inputs and other interactive elements that must meet non-text contrast.
- **Slate Night** (`background-dark`): the dark-mode ground, a desaturated blue-slate rather than pure black.
- **Slate Surface / Raised Slate / Sunken Slate** (`surface-dark`, `surface-raised-dark`, `surface-sunken-dark`): the dark-mode equivalents of the paper stack.

Contrast is measured against WCAG 2.2: Ledger Ink on Warm Stone is 15.9:1, Muted Ink is 5.7:1, status text on its tint ranges 5.1–5.9:1, and dark-mode equivalents sit at 7.3:1 or higher. Control Line reaches 3.6:1 against Warm Stone, clearing the 3:1 non-text threshold.

Dark mode is class-based: add `dark` to `<html>`. Both themes live in one token map, so components never hard-code a light or dark colour.

### Named Rules

**The Ten-Percent Signal Rule.** Ultramarine covers no more than 10% of any viewport. Its scarcity is what makes it read as an instruction. No gradients, glows, or coloured shadows.

**The Two-Channel Status Rule.** Status and priority always ship as a label plus a shape: a dot for status, three ascending bars for priority. Colour is the third channel, never the only one.

**The Warm Paper Rule.** Light mode never uses pure white as a page or card ground; `surface-raised` is the only near-white step and is reserved for overlays. Dark mode never uses pure black.

**The Semantic-Only Rule.** Status hues never become button colours, link colours, or decorative borders. If a colour is not reporting state, it is not in the palette for that job.

## Typography

**Display Font:** Plus Jakarta Sans (with `ui-sans-serif`, `system-ui`, `sans-serif`)
**Body Font:** Inter (with `ui-sans-serif`, `system-ui`, `sans-serif`)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace`, `SFMono-Regular`, `monospace`)

**Character:** Plus Jakarta Sans gives headings a compact, slightly geometric confidence without turning them into a brand display face. Inter keeps controls and body copy neutral and legible at dashboard sizes. JetBrains Mono is the ledger voice: it makes budgets, dates, percentages, and counts align and feel audited rather than decorative.

All three are loaded through `next/font/google` and exposed as `--font-plus-jakarta`, `--font-inter`, and `--font-jetbrains-mono`. Tailwind consumes them as `font-heading`, `font-sans`, and `font-mono`; the numeric utility is `figure`.

### Hierarchy

- **Display** (Plus Jakarta Sans 700, 48px, 1.05, −0.03em): page titles only; maximum two lines. On mobile it scales to 32–36px, never below 30px.
- **Headline** (Plus Jakarta Sans 600, 28px, 1.15, −0.02em): section titles and major panel headings. Use sentence case.
- **Title** (Plus Jakarta Sans 600, 18px, 1.3, −0.01em): project names, card titles, dialog titles.
- **Body** (Inter 400, 15px, 1.55): interface copy, descriptions, form values. Keep measures to 65–75 characters; in a dashboard, prefer 45–65.
- **Label** (Inter 600, 12px, 1.2, 0.08em, uppercase): table headers, field labels, and status metadata. Not for eyebrows above headings.
- **Figure** (JetBrains Mono 500, 20px, 1.2, −0.02em, tabular): budgets, percentages, dates, counts, and IDs. Smaller figures may drop to 12–14px, but never change family.

### Named Rules

**The Figure Rule.** Every currency amount, percentage, date, count, and identifier is set in JetBrains Mono with tabular figures. Inter may carry the label beside it, but never the number itself.

**The 14px Floor Rule.** Body copy is 15px; control text never goes below 14px; 12px is reserved for uppercase labels and metadata. Anything smaller is not allowed, regardless of how elegant it looks.

**The Three-Voice Rule.** There are exactly three families. Do not introduce a fourth for quotes, code, badges, or "a little more personality".

## Layout

The dashboard uses a fixed 248px ink rail on desktop and a fluid content field. Content is capped at 1440px with 32px page padding at wide sizes, 24px on tablet, and 16px on mobile. Spacing follows an 8px rhythm, with a 4px half-step permitted only for icon optics and tight inline pairs.

The page header is a single band: page title and a short context line on the left, primary action on the right. Section gaps are 32px; within a section, heading to content is 16px, card grids use 16px gaps, and form rows use 20px. Table rows are 48px tall on desktop and 56px on touch, with 12px horizontal cell padding. The mobile navigation becomes a top bar; the rail never shrinks into a strip of unlabeled icons.

Twelve columns guide composition but do not enforce a rigid card grid. Lists, tables, and detail panels should feel like parts of one working surface, not a collection of widgets. Breakpoints are 640px (stack filters and actions), 768px (two-column detail), 1024px (rail becomes top navigation), and 1280px (full three-zone workspace).

**The One-Plane Rule.** Data lives on one content plane. Cards may group related facts, but a card inside a card is always wrong; use a rule or a quiet sunken band instead.

## Elevation & Depth

Depth is border-first. At rest, panels are flat: a 1px hairline on `surface`, no shadow, no gradient. Hover changes background or border colour, never vertical position. Shadows belong only to things that actually leave the page plane: dropdowns, popovers, dialogs, and toasts.

### Shadow Vocabulary

- **Overlay** (`--elevation-overlay`): `0 1px 2px rgb(23 26 25 / 0.06), 0 12px 32px -12px rgb(23 26 25 / 0.22)`. Menus, comboboxes, popovers, and hover cards.
- **Modal** (`--elevation-modal`): `0 2px 4px rgb(23 26 25 / 0.06), 0 28px 64px -20px rgb(23 26 25 / 0.32)`. Dialogs and the command palette.
- **Dark mode** uses the same role and border-first logic with deeper black shadows and a slightly stronger surface contrast, because shadow alone is less visible on slate.

### Named Rules

**The Flat-at-Rest Rule.** If an element is not floating above the page, it does not cast a shadow. A card with a 1px border and a wide soft shadow is a ghost card and is not part of this system.

## Shapes

Corners are precise, not soft. Controls use an 8px radius, cards and panels 12px, overlays 16px, and the smallest tags 4px. The full pill radius is reserved for avatars and compact toggles; it is never used for primary buttons, cards, or status tags.

Rules are 1px hairlines in `border`; interactive boundaries use `border-strong` so they remain visible. Focus is a 2px `focus-ring` outline with a 2px offset. Active navigation carries a `rail-active` block, a `rail-accent` icon, and a 20px signal trace; it does not use a one-sided border on a rounded card.

**The Single-Frame Rule.** Every container gets either a border or a shadow, never both. Grouping inside a panel is done with spacing, a sunken band, or a hairline divider.

## Components

### Buttons

- **Shape:** 8px radius, 40px height, 16px horizontal padding, Inter 500 at 14px.
- **Primary:** `accent` background with `accent-foreground` text. One per view; it names the action ("Tambah proyek"), never "Submit".
- **Hover / Focus:** background shifts to `accent-hover` over 120ms; focus-visible adds a 2px ring with 2px offset; active presses to `scale(0.99)` with no bounce.
- **Secondary:** `surface` background, 1px `border-strong`, `foreground` text. Hover fills with `surface-sunken`.
- **Ghost:** transparent background, `muted` text; hover uses `surface-sunken` and text shifts to `foreground`.
- **Disabled:** 45% opacity, no hover, cursor not-allowed. Never rely on colour alone to explain why it is disabled.

### Chips and Tags

- **Status:** 4px radius, 24px height, 9px horizontal padding, `*-soft` background, `*` text, 6px dot. Label stays sentence case ("In Progress", "Review", "Completed").
- **Priority:** no filled pill. Show three ascending 3px bars plus the label; low fills one bar, medium two, high three. High uses `priority-high` text and bars, never a red block.
- **Selected filter:** `accent-soft` background, `accent-soft-foreground` text, 1px `accent` border. Unselected filters are quiet and borderless until hover.

### Cards / Containers

- **Corner Style:** 12px radius.
- **Background:** `surface` on `background`; `surface-sunken` for inset groups.
- **Shadow Strategy:** none at rest; see Elevation.
- **Border:** 1px `border`; hover raises the border to `border-strong`.
- **Internal Padding:** 20px desktop, 16px mobile. Project cards use a 16px vertical stack between name, client, and data.
- **Content order:** project name, client, status and priority, budget and deadline, then progress. The budget is the only large figure on the card.

### Inputs / Fields

- **Style:** 40px height, `surface` background, 1px `border-strong`, 8px radius, 12px horizontal padding, Inter 15px.
- **Focus:** border becomes `accent` and a 2px ring appears with a 2px offset; the ring is never clipped by an `overflow-hidden` parent.
- **Placeholder:** `subtle`, never lighter than 4.5:1.
- **Error:** border and message use `danger`; the message names the problem and the fix. Disabled fields use `surface-sunken` with `muted` text.
- **Search:** magnifier icon at 16px, 1.75 stroke, 8px gap; the input keeps a visible label or `aria-label`.

### Navigation

- **Desktop:** 248px `rail`, logo at the top, groups separated by a 1px `rail`-tinted divider, 44px items with 8px radius and 18px icons.
- **Active:** `rail-active` block, `rail-foreground` label, `rail-accent` icon, and a 20px signal trace at the trailing edge. Hover uses a subtle lightening of the rail, not an accent flood.
- **Mobile:** the rail becomes a top bar with a menu button; navigation labels remain visible in the sheet. No icon-only primary navigation.

### Data Table

- **Header:** `surface-sunken`, 12px uppercase Inter 600 with 0.08em tracking; sortable headers show a persistent 14px sort glyph.
- **Rows:** 48px, hairline separator, hover `surface-sunken`. Numeric cells are right-aligned and use the figure style.
- **States:** selected row uses `accent-soft` with an `accent` marker; empty state uses a short sentence and the next action, not an illustration.
- **Responsive:** below 768px, rows become stacked records with labels; do not hide columns or force horizontal scrolling for the primary project list.

### Progress

- **Style:** 6px track in `surface-sunken`, 6px fill in `status-progress`, 4px radius. The percentage sits to the right in JetBrains Mono 12px, tabular.
- **Meaning:** progress is capacity, not decoration. Never animate it on first paint; update it with a 260ms width transition only after a user action.
- **Signature:** the active project may carry a 20px signal trace beside its status, but the same trace cannot appear on every row.

### Motion

Micro-interactions are short and directional: 120ms for hover and press, 180ms for state changes, 260ms for overlays. Use `cubic-bezier(0.2, 0.8, 0.2, 1)`; exits use a faster ease-in. Nothing bounces, floats, or loops. Respect `prefers-reduced-motion` and keep all content visible at rest.

## Do's and Don'ts

### Do:

- **Do** use `figure` styling for every amount, percentage, date, and count, and right-align numeric columns.
- **Do** keep the accent below 10% of the viewport and reserve it for action, selection, and focus.
- **Do** pair every status and priority colour with a text label and its shape (dot or bars).
- **Do** keep one content plane: border or shadow, never both, and no nested cards.
- **Do** verify both themes; dark mode must preserve the same hierarchy and contrast, not merely invert lightness.
- **Do** show empty, loading, and error states with their next action and honest copy.
- **Do** use 44×44px minimum targets for icon buttons and keep focus rings visible.

### Don't:

- **Don't** use gradients, glassmorphism, coloured glows, or gradient text.
- **Don't** use pure black, pure white page grounds, or neutral greys that belong to no warm/slate family.
- **Don't** use status colours for primary buttons, links, or decoration.
- **Don't** put an eyebrow or kicker above a heading; the heading carries its own weight.
- **Don't** use a fourth typeface, script accents, or monospace for non-numeric prose.
- **Don't** use pill-shaped primary buttons, one-sided accent borders, or cards floating on wide soft shadows.
- **Don't** hide a table column instead of reflowing its meaning on small screens.
- **Don't** animate entrance effects or progress on first paint; the screen must be legible before motion begins.
