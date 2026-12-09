# Patcharapon Sangsatra Portfolio

Portfolio of Patcharapon Sangsatra: delivered projects, services, live demos with sample data and a contact form. A static Next.js site served by GitHub Pages.

**Live:** [patcharapon-san.github.io](https://patcharapon-san.github.io)

## Pages

| Path | What it shows |
|---|---|
| `/` | Delivery flow, selected work, industries and demos |
| `/services` | What I offer, end to end |
| `/work` | All projects, filtered by delivery step and industry |
| `/work/[slug]` | Case study pages |
| `/demos` | Interactive demos with sample data |
| `/about` | Experience, industries and skills |
| `/contact` | Contact form (sent through the contact Worker) |
| `/design-system` | Token and component reference, `npm run dev` only (404 on the live site) |

## Stack

- **Next.js 15** (App Router, `output: "export"`, trailing slashes) with **React 19** and **TypeScript**
- **MUI 7** with Emotion, plus Tailwind CSS 4 for a few utilities
- **Fonts:** Space Grotesk (headings), Inter (body), JetBrains Mono (labels)
- **Contact form:** Cloudflare Worker + Resend + Turnstile, see [`workers/contact/README.md`](workers/contact/README.md)
- **Analytics:** Cloudflare Web Analytics, loaded only in production builds (`src/components/Analytics.tsx`)

## Getting started

Requires Node.js 20 (the version CI uses).

```bash
git clone https://github.com/patcharapon-san/patcharapon-san.github.io.git
cd patcharapon-san.github.io
npm ci
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with Turbopack |
| `npm run build` | Static export to `out/` (then removes `out/design-system`) |
| `npm run lint` | ESLint |

Optional public settings (`.env.local`, never committed):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Contact Worker URL, e.g. `http://localhost:8787` when testing the Worker locally |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Overrides the Web Analytics token in `src/config/analytics.ts` |

## Project structure

```
public/                  Static assets (WebP images, og-image)
src/
  app/                   Pages, layout, sitemap.ts, robots.ts, globals.css
  design/                tokens.ts (single source of truth), theme.ts, TokenStyles
  components/ui/         Design-system components (SiteNav, Section, WorkList, ...)
  components/charts/     Small SVG charts for the demos
  components/diagrams/   Flow diagrams for the demos
  data/                  Page content: projects, services, demos, about, site
  config/                Public settings: contact endpoint and keys, analytics token
workers/contact/         Cloudflare Worker that sends the contact form
docs/                    Revamp plan and design-system notes
```

## Design system

Version 3, "navy + cognac". Colours, type, spacing and radii live in `src/design/tokens.ts` and reach MUI (`theme.ts`) and plain CSS (`--ds-*` variables) from there.

- **Light:** warm paper background, navy actions, cognac highlights.
- **Dark:** navy page, periwinkle actions, copper highlights.
- **Accessibility:** skip link, visible focus ring, 44 px tap targets for text links, form field outlines at 3:1 contrast.

More in [`docs/design-system.md`](docs/design-system.md).

## Deployment

- **Site:** every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `out/` to GitHub Pages.
- **Contact Worker:** deployed by hand with `npx wrangler deploy` in `workers/contact/`. Merging to `main` does not update it.

## Contact

- Portfolio: [patcharapon-san.github.io](https://patcharapon-san.github.io)
- LinkedIn: [patcharaponsan](https://www.linkedin.com/in/patcharaponsan/)
- GitHub: [@patcharapon-san](https://github.com/patcharapon-san)

Personal portfolio code: feel free to learn from the structure, but please don't copy the content.
