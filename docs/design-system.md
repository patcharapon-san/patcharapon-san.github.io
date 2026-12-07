# Design system

Look A (light, default) + Look B as dark mode. Preview: `/design-system` (not indexed by search engines).

## Where things live

| What | File |
|---|---|
| Tokens: colors (light + dark), typography, spacing, radius, layout, breakpoints, motion | `src/design/tokens.ts` |
| MUI theme built from tokens (CSS variables, `data-theme` on `<html>`) | `src/design/theme.ts` |
| `--ds-*` CSS variables for plain CSS / Tailwind (`bg-ds-surface`, `text-ds-text-muted`, …) | `src/design/TokenStyles.tsx`, `src/app/globals.css` |
| Components | `src/components/ui/` |

## Rules for pages

1. Build pages from `Section`s (`PageHeader` first on inner pages, a `cta` Section last).
2. No hard-coded colors, font sizes or spacing. Use theme palette keys (`text.secondary`, `primary.main`, `divider`), `ds("token")`, or spacing units (1 = 4 px).
3. Content comes from `src/data/*.ts`, not from page files.
4. New UI parts go into `src/components/ui/` first, then pages use them.
5. Check every new page in light and dark mode, desktop and phone width.

## Components

`PageContainer` · `Section` (tones: default, alt, hero, cta) · `PageHeader` · `Eyebrow` · `Card` · `Grid` · `Tag` / `TagList` · `Stat` · `Thumb` · `ArrowLink` · `Button` (primary, secondary, ghost) · `StepFlow` · `ProjectCard` · `DemoFrame` (loads demo on click) · `FormField` · `ThemeToggle`

## Notes

- Both modes use Inter + JetBrains Mono. Look B's Space Grotesk headings were left out so switching mode doesn't change the fonts.
- Dark mode toggle is only on `/design-system` until the old pages are rebuilt (week 3–4); old components still use the previous color variables.
