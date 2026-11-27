# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Namilani Digital
**Generated:** 2026-11-27 19:20:23
**Category:** Creative Agency
**Design Dials:** Variance 3/10 (Centered / Minimal) | Motion 2/10 (Subtle) | Density 3/10 (Spacious)

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Background | `#F7F2E9` | `--color-background` |
| Surface | `#F7F2E9` | `--color-surface` |
| Surface Raised | `#EFE7D8` | `--color-surface-raised` |
| Surface Dark | `#072825` | `--color-surface-dark` |
| Foreground | `#1C1A17` | `--color-foreground` |
| Muted Foreground | `#6B6459` | `--color-foreground-muted` |
| Border | `#C9B79F` | `--color-border-subtle` |
| Primary | `#E9665C` | `--color-primary` |
| Primary Strong | `#D95248` | `--color-primary-strong` |
| On Primary | `#1C1A17` | `--color-on-primary` |
| Accent | `#0E7C6F` | `--color-accent` |
| Accent Strong | `#0A6459` | `--color-accent-strong` |
| On Accent | `#F7F2E9` | `--color-on-accent` |
| Orange | `#C97B3C` | `--color-orange` |
| Orange Ink | `#7A441A` | `--color-orange-ink` |
| Forest | `#0B3B38` | `--color-forest` |
| Ring | `#0A6459` | `--color-ring` |

**Color Notes:** Warm paper background, forest/navy depth, coral primary, teal and orange accents; override generated palette with these approved brand colors.

### Typography

- **Heading Font:** Fraunces
- **Body Font:** Inter
- **Mood:** warm editorial, spacious, confident, practical, accessible, high-contrast without cold corporate styling
- **Type Scale:** `--text-display`, `--text-h1`, `--text-h2`, `--text-h3`, `--text-lead`, `--text-body-sm`, `--text-label`

Use the existing `next/font` setup in `app/layout.tsx`; do not add Google Fonts CSS imports.

### Spacing Variables

*Density: 3/10 — Spacious*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `24px` / `1.5rem` | Standard padding |
| `--space-lg` | `32px` / `2rem` | Section padding |
| `--space-xl` | `48px` / `3rem` | Large gaps |
| `--space-2xl` | `64px` / `4rem` | Section margins |
| `--space-3xl` | `96px` / `6rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
.btn-primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
  min-height: 2.75rem;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-control);
  font-weight: 600;
  letter-spacing: 0.12em;
  transition: background-color 200ms var(--ease-out-soft), box-shadow 200ms var(--ease-out-soft);
  cursor: pointer;
}

.btn-primary:hover {
  background: var(--color-primary-strong);
}
```

### Cards

```css
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  transition: box-shadow 200ms var(--ease-out-soft);
}

.card:hover {
  box-shadow: var(--shadow-card-hover);
}
```

### Inputs

```css
.input {
  min-height: 2.75rem;
  padding: 0.75rem 0.875rem;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-foreground);
  font-size: var(--text-body-sm);
  transition: border-color 200ms var(--ease-out-soft), box-shadow 200ms var(--ease-out-soft);
}

.input:focus-visible {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 4px var(--color-accent-strong);
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: var(--color-surface);
  color: var(--color-foreground);
  border-radius: var(--radius-panel);
  padding: 32px;
  box-shadow: var(--shadow-lift);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Minimalism & Swiss Style

**Keywords:** Warm, editorial, spacious, functional, high contrast, paper texture, Fraunces headings, Inter body, responsive, accessible

**Best For:** Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools

**Key Effects:** Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

### Page Pattern

**Pattern Name:** Scroll-Triggered Storytelling

- **Conversion Strategy:** Keep the narrative understandable without scroll-driven effects. Use progress indicator. Mobile: simplify animations. Keep DOM reading order complete; disable parallax and scroll-scrub under reduced motion. Pause scroll animation when offscreen or hidden and render each chapter in its final readable state under reduced motion.
- **CTA Placement:** End of each chapter (mini) + Final climax CTA
- **Section Order:** Intro hook > Chapter 1 (problem) > Chapter 2 (journey) > Chapter 3 (solution) > Climax CTA

---

## Motion

**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`

```js
motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
```

**Framework notes:** Use the existing Motion components in this project; skip non-essential motion and render the final state immediately under `prefers-reduced-motion: reduce`.

- ✅ Keep the y offset small (8-16px) so it reads as a fade, not a slide
- ❌ Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback
- ⚡ toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

---

## Anti-Patterns (Do NOT Use)

- ❌ Corporate minimalism
- ❌ Hidden portfolio

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
