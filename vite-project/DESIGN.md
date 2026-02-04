# Design Guide — Minimal Blog Theme ✨

This short guide documents the minimal visual system used in this project and quick instructions for future tweaks.

## Color & Theme Variables
- Primary page background: `--color-bg` (#f8fafc)
- Card background: `--color-card` (#ffffff)
- Border: `--color-border` (#e6e9ee)
- Text: `--color-text` (#0f172a)
- Muted text: `--color-muted` (#64748b)
- Accent / interactive color: `--color-primary` (#f97316) — warm coral (Modern Elegant)

Change these variables in `src/index.css` under `:root` to adjust the entire theme.

## Spacing & Typography
- Default spacing tokens: `--spacing-sm`, `--spacing-md`, `--spacing-lg`.
- Font: Inter (defined in `index.css`).
- Headings sizes use legacy variables like `--font-size-4xl` for compatibility.

## Components & Patterns
- Header: `src/components/Header.jsx` and `Header.css` — uses `.logo-mark` SVG and minimal text. The text hides on narrow screens.
- Buttons: `.btn`, `.btn-primary` — have subtle lift on hover and `:focus-visible` rings for accessibility.
- Cards: `.card`, `.post-card`, `.post-item` — white background, subtle border, and shadow; interactive states include small lift + shadow.
- Animations: `.fade-in` keyframe used for list & element entrance. Staggering implemented by setting inline `style={{ animationDelay: 'XXms' }}` when rendering lists (see `Home.jsx`).

## Accessibility & Interaction
- Keyboard focus uses `:focus-visible` with a subtle outline for interactive elements.
- All interactive elements (links, buttons, cards) have hover and focus states for discoverability.

## Quick tasks
- To switch to full grayscale: set `--color-primary` to a near-neutral (e.g., `#111827`) and set link colors to `var(--color-text)`.
- To change animation timing/stagger: update `.fade-in` duration in `index.css` and the incremental multiplier in `Home.jsx` (currently `index * 60ms`).

---
If you'd like, I can add a small visual palette preview or generate a `design-tokens.json` for tooling. 👍
