# Portfolio revamp 2026

Status: in progress (week 1). Target launch: about 8 Jan 2027.
Branch: `revamp/2026`. Nothing goes to `main` or is deployed without the owner's OK.

## Goal

Win freelance clients and show what the owner can do. Home leads with the work, not a CV-style profile.
Main message: I can cover every step of a project, working with the client's team or leading it — requirements, design, build, deploy & DevOps, audit, consulting.

## Content rules

- No client or brand names, logos, real screenshots, live links, or client business numbers. No client has given permission yet.
- Projects are described anonymised (industry + market). Technical facts are fine (tests, running cost, delivery facts).
- No prices, rates or quote amounts anywhere.
- AI tools are not mentioned.
- Visual proof comes from demos with made-up data and from diagrams.
- Never invent facts or numbers. Project content comes only from the owner.

## Site map

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Headline, delivery flow (5 steps, each linked to proof), featured work, industries strip, 2 live demos, contact call to action |
| Services | `/services` | 4 offers: social-commerce & chat automation · e-commerce builds (custom or headless Shopify) · integrations, CI/CD & production rescue · technical consulting. Plus "How I work". |
| Work | `/work` | All projects, filter by delivery step and industry |
| Case study | `/work/[slug]` | Problem → what was built → result, stack, steps covered |
| Demos | `/demos` | The 4 interactive demos (real page, not a redirect) |
| About | `/about` | Story, experience, skills (Skills page merges in here) |
| Contact | `/contact` | Email link + form that sends to the owner's email through Resend |

Old routes (`/skills`, `/showcase`, `/project-portfolio/*`) redirect to their new homes.

## Industries

| Group | Industries | Where shown |
|---|---|---|
| Current | Consulting · Oil & Gas · Beauty & cosmetics retail · Consumer D2C retail · Food & beverage · Marketing agency | Home industries strip |
| Past (projects ended, support finished) | Manufacturing · HR · Government visa processing | Work list and About only, marked as past work |

## Contact form (Resend)

GitHub Pages only serves static files, and a Resend API key must never be in browser code. The form therefore posts to a small serverless endpoint that holds the key and calls Resend.

```
Browser form ──POST JSON──▶ Cloudflare Worker /contact ──Resend API──▶ owner's inbox
                             (API key as Worker secret, spam check, rate limit)
```

- Endpoint: Cloudflare Worker (free plan), code in `workers/contact/` in this repo, deployed with Wrangler. The key is stored only as a Worker secret, never in the repo.
- Spam protection: Cloudflare Turnstile (free, no puzzles for most visitors) + honeypot field + rate limit per IP.
- CORS: only `https://patcharapon-san.github.io` (and localhost in dev) may call the endpoint.
- Fields: name, email, project type (consulting / build / audit & DevOps / other), message, optional timeline. No budget or price field.
- Email: sent to the owner with `reply_to` set to the visitor, so a reply goes straight to them.
- Sender: Resend's test sender `onboarding@resend.dev`. The site stays on `patcharapon-san.github.io`, which can't be verified in Resend, and the test sender delivers only to the Resend account's email. That is the receiving inbox, so it fits.
- Receiving inbox: the owner's Resend account email, stored only as the Worker secret `TO_EMAIL`. Not shown on the site or written in the repo.
- Public contact email (site footer, `mailto:` fallback, owner's replies to clients): `p.sangsartra@gmail.com` (confirmed 2026-12-07).
- No confirmation email to visitors: the test sender can't send to other addresses. The form shows an on-screen confirmation instead. A custom domain later would allow one.
- Effort: about 1 day (Worker, form component, Turnstile, tests). Worker done: `workers/contact/` (11 tests pass). Deployed 2026-12-07 at `https://portfolio-contact.p-sangsartra.workers.dev` (live checks pass; real email test passed 2026-12-07; Turnstile bot check on and verified 2026-12-07). Site config: `src/config/contact.ts`.

Owner setup: Resend + Cloudflare accounts ✓ (2026-12-07). Still needed at deploy time: Resend API key as a Worker secret, `wrangler deploy`, optional Turnstile site.

## Design system

One source of truth for theme and page standards. Look chosen 2026-12-07: **Version 3, navy + cognac** (replaced Version 2, indigo, the same day). Navy `#1B2A4A` carries actions (buttons, links); cognac `#9A5228` marks highlights (eyebrow labels, headline accent, section numbers). Dark mode: navy page `#0C1220`, periwinkle `#9DB4F0` actions, copper `#E0A270` highlights. Warm paper background, flat hero, hard offset shadows, squarer corners (radius 4/6/8/12), numbered sections on a ruled line, and one full-width navy band per page at most. Space Grotesk headings, Inter body, JetBrains Mono labels. Every page was designed on the design canvas before the build.

### Tokens — `src/design/tokens.ts`

| Group | Contents |
|---|---|
| Color | `bg`, `surface`, `surfaceAlt`, `text`, `textMuted`, `primary`, `primaryContrast`, `accent`, `border`, `success`, `warning`, `danger`; light + dark sets |
| Typography | font families (heading, body, mono); scale `xs`–`5xl`; weights; line heights |
| Spacing | 4 px base: `0, 1, 2, 3, 4, 6, 8, 12, 16, 24` |
| Radius | `sm`, `md`, `lg`, `full` |
| Shadow | `sm`, `md`, `lg` |
| Layout | breakpoints (`sm 600`, `md 900`, `lg 1200`), container widths, section padding |
| Motion | durations, easing; respects `prefers-reduced-motion` |

Tokens feed both the MUI theme (`createTheme`) and Tailwind (CSS variables in `globals.css`), so both stay in sync. No hard-coded colors or sizes in pages.

### Components — `src/components/ui/`

| Component | Use |
|---|---|
| `Button` | primary / secondary / ghost; sizes; link or button |
| `Section` | page section with standard padding, optional title + intro |
| `Container` | standard max width |
| `Card` | base surface |
| `ProjectCard` | project summary with industry, steps, stack tags |
| `Tag` | stack, industry, step labels |
| `Stat` | number + label (verified facts only) |
| `StepFlow` | the 5-step delivery flow on Home |
| `DemoFrame` | wraps an interactive demo; loads on click to keep pages fast |
| `SiteNav`, `SiteFooter` | header and footer on every page; "Start a project" button; footer call to action hidden on `/contact` |
| `HeroDemo` | Home hero: step-by-step comment → order demo |
| `FlowDiagram`, `PipelineDiagram`, `IndustryTiles` | card diagrams and industry tiles |
| `WorkList` | Work page filters by step and industry, kept in the URL |
| `DemoCard` | demo card that loads its preview on click |
| `ContactForm` | project form → contact Worker; Turnstile + honeypot; stays disabled until the page is ready |
| `FormField` | input, textarea, select with label + error |
| `PageHeader` | page title + intro |

### Page standard

Every page uses `PageHeader` → `Section`s → closing contact call to action. Content lives in `src/data/*.ts`, not inside page files.

## Schedule

| Week | Work |
|---|---|
| 1 (7–11 Dec) | Images optimised ✓ · starter files removed ✓ · site map ✓ · Home wireframe ✓ · 2 look options ✓ (`docs/mockups/`) |
| 2 (14–18 Dec) | Tokens + components ✓ (started early, 7 Dec; see `docs/design-system.md`) · Home mockup for approval |
| 3 (21–24 Dec) | Home, Work + case studies, Services, Contact + Resend Worker ✓ (built early, 7 Dec) |
| 4 (28 Dec–5 Jan) | About ✓, Demos page ✓, redirects ✓ (7 Dec) · `/demos/*` pages restyled ✓ (7 Dec) · sitemap/robots/404 · speed + mobile checks |
| Launch | Owner review and fixes, then deploy with owner OK |

## Open decisions (owner)

2. Contact form: backend and form UI done; needs the Worker deployed and the Turnstile site key before it can send.
3. Content still needed from the owner (shown on the site as `[…]` placeholders):
   - ETL case study: steps covered. (Market: Thailand. Duration dropped from all projects on 2026-12-07: delivery speed depends on each project's requirements, so a bare number misleads.)
   - Past projects (visa processing, production tracking, recruitment): steps covered.
   - ~~Portrait photo for About~~ — received 2026-12-07, in `public/images/portrait.webp`.
   - ~~Confirm start year~~ Confirmed: building software since June 2016; current role Specialist; works in English and Thai.
4. Clean-up done (2026-12-07): old components (`Navbar`, `Footer`, `HeroSection`, galleries and others), unused data files, the old blue colour palette and 13 unused images were removed.

Decided: Look A with Look B as dark mode; Home demos = Social commerce funnel + ETL pipeline run (2026-12-07) · form via Resend (2026-12-07) · industries as above (2026-12-07) · 3 unused images deleted (2026-12-07; `public/` now 640 KB) · look = Version 3, navy + cognac (2026-12-07; replaced Version 2) · `@mui/material-nextjs` added to fix style hydration (2026-12-07).
