# Design system

Version 3, "navy + cognac". Light mode is the default, dark mode is a full second scheme. Preview: `/design-system` in `npm run dev` only (the live site returns 404).

## Where things live

| What | File |
|---|---|
| Tokens: colors (light + dark), typography, spacing, radius, layout, breakpoints, motion | `src/design/tokens.ts` |
| MUI theme built from tokens (CSS variables, `data-theme` on `<html>`) | `src/design/theme.ts` |
| `--ds-*` CSS variables for plain CSS / Tailwind (`bg-ds-surface`, `text-ds-text-muted`, …) | `src/design/TokenStyles.tsx`, `src/app/globals.css` |
| Components | `src/components/ui/` (exported from `index.ts`) |

## Look

- **Light:** warm paper background, navy for buttons and links, cognac for highlights.
- **Dark:** navy page, periwinkle for actions, copper for highlights.
- **Type:** Space Grotesk headings, Inter body text, JetBrains Mono labels.
- **Surfaces:** flat. Borders carry the structure, not drop shadows.

## Rules for pages

1. Build pages from `Section`s (`PageHeader` first on inner pages, a `cta` Section last).
2. No hard-coded colors, font sizes or spacing. Use theme palette keys (`text.secondary`, `primary.main`, `divider`), `ds("token")` from `@/design/tokens`, or spacing units (1 = 4 px).
3. Content comes from `src/data/*.ts`, not from page files.
4. New UI parts go into `src/components/ui/` first, then pages use them.
5. Check every new page in light and dark mode, desktop and phone width (375 px).

## Accessibility

- A skip link ("Skip to content") is the first focusable element; `<main id="main">` receives focus.
- Every link, button and field shows a 2 px focus ring in the primary color.
- Text links that stand alone (arrow links, footer links) are at least 44 px tall.
- Form field outlines use `fieldBorder` (3:1 against the page); `border` is for decorative dividers only.
- Status colors for the demos (`statusIdle`, `statusDone`, …): check 3:1 against the surface they sit on when you change them.

## Components

Layout: `PageContainer` · `Section` (tones: default, alt, hero, cta) · `PageHeader` · `Eyebrow`

Content: `Card` · `Grid` · `Tag` / `TagList` · `Stat` · `Thumb` · `ArrowLink`

Patterns: `Button` (primary, secondary, ghost) · `StepFlow` · `ProjectCard` · `DemoFrame` (loads demo on click) · `FormField` · `ThemeToggle`

Visuals: `FlowDiagram` · `PipelineDiagram` · `IndustryTiles`

Site parts: `SiteNav` · `SiteFooter` · `HeroDemo` · `ProjectTile` · `WorkList` · `DemoCard` · `ContactForm` · `DemoGuide` (+ `useStepPlayer`)

## Notes

- The demo pages and `CaseStudy.tsx` use `ds()` directly. The old `colorCombos` helper (`src/utils/colors.ts`) was removed.
- `src/app/sitemap.ts` lists demos and case studies automatically; add any new top-level page by hand.
