# Portfolio Redesign — Design Doc (2026-12-08)

Status: approved by Geoffrey (v3 visual mockup reviewed and green-lit for build & deploy)
Visual reference of record: `.superpowers/brainstorm/1597-1796705316/content/pofology-hybrid-v3.html`
(lives only in the local brainstorm session; this doc carries the spec forward)

## Intent & why

Rebuild geoff-ayap.site from the current dark "ops console" look into a light, friendly,
card-based portfolio (modeled on pofology.vercel.app's layout language) that still carries
Geoffrey's systems-log personality — status chips, mono date chips, the typed rotating line,
impact lines — as small accents, not as the dominant voice. Goal: a polished, modern single
page that positions him as a senior engineer (15+ yrs, uptime-critical systems) for
recruiters and clients.

## Goals

- Single-page scroll: Hero → About → Experience & Trainings → Projects → Recognition → Contact → Footer
- Look and feel per the approved v3 mockup: light-first, white cards on soft gray, rounded
  corners, soft shadows, pill buttons, centered hero with circular photo + multicolor ring,
  floating ops-flavored confetti shapes, marker-highlight section titles
- Light + dark mode via CSS variables, no flash on load, toggle persisted. **First-visit
  default (builder-check resolution):** respect `prefers-color-scheme` per the original
  brief — light unless the OS explicitly prefers dark; the dark theme stays first-class
  via the toggle. The approved design is light-first.
- Working typed rotating line, `prefers-reduced-motion` respected everywhere
- Keep `/about`, `/experience`, `/projects`, `/contact` working as **301 redirects to home
  section anchors** (`/#about` etc.) — decided: single-page + redirects, not multi-page
  (kills content duplication at the root; sitemap slims to one canonical URL)
- SEO: per-section landing merged into one canonical page; `title`/`description` meta,
  canonical URL, OG/Twitter tags + generated 1200×630 share image, JSON-LD `Person`,
  fixed `sitemap.xml` namespace (`sitemaps.org`), existing `robots.txt` kept
- Accessibility: WCAG AA in both themes, semantic landmarks, skip-to-content link,
  visible focus states, keyboard-accessible toggle/carousel-free sections, alt text
- Performance: Lighthouse 95+ all categories; self-hosted subset fonts (woff2, preloaded,
  no Google Fonts CDN); generated project cover art as sized static assets or CSS; minimal JS
- Tests: **Vitest + React Testing Library** (not Jest — Vite-native, same API, no config
  friction; Geoffrey informed, no objection). Smoke test per route + key components
  (timeline cards, theme toggle, project cards, typed line)
- ESLint + Prettier, clean pass, wired into `npm run check`
- README section: how to edit content in the data files + full TODO list

## Non-goals / anti-goals

- No skill percentage bars, "cup of coffee" counters, or services section (excluded by Geoffrey)
- No testimonials section (empty today; data schema includes optional testimonials that render
  only when non-empty — future-proofing only)
- No blog/posts section
- Do not invent metrics, testimonials, or claims. Unverified items = clearly marked TODO slots
- Do not copy code/images/assets from timbaker.me, developerFolio, or Pofology — layout
  inspiration only

## Constraints

- React Router v7 framework mode + Cloudflare Workers (unchanged), TypeScript strict
- Tailwind CSS 4 stays. **DaisyUI stays as a dependency** but demoted: themes remapped to the
  new palette (bg/card/ink/dim/faint/line/amber/teal/blue/violet tokens), used mainly for
  form controls; all signature components are bespoke CSS co-located with Tailwind utilities
- Content lives in typed, centralized files under `app/data/` (moved from `app/lib/data.ts`;
  builder-call: repo convention — `src/` in the original brief was an example, and only
  `app/**` is type-checked by tsconfig.cloudflare.json). Zod-validated at module load;
  content edits must never touch components
- lucide-react icon note: brand icons (GitHub/LinkedIn) stay as inline SVGs — the installed
  version dropped them (intentional, per prior handoff)
- No `Co-Authored-By` trailer on commits (repo rule)

## How it gets made (decided)

- **Accent color: amber** (brand continuity from the live site; Pofology's crimson noted as a
  one-variable swap if Geoffrey changes his mind later)
- **Hero photo: Geoffrey's GitHub avatar** (Gundam illustration) ships as the temporary image,
  marked as a content TODO — swap = drop a portrait into `public/` + edit one data field
- **Fonts**: Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono (accent voice) —
  self-hosted woff2 subsets in `public/fonts/`, `font-display: swap`, preloaded
- **Route structure**: `routes.ts` keeps `index` (home, now the full single-page) + a tiny
  redirect route module for the four legacy paths using `redirect(..., 301)`; `/api/contact`
  stays only if a form backend is chosen
- **Contact form**: DECIDED — **Formspree** (Geoffrey picked it, 2026-12-08). The form POSTs
  to `https://formspree.io/f/<id>`; the endpoint id lives in `app/data/site.ts` as
  `formspreeId: string | null`. Until Geoffrey creates the form and pastes the real id,
  the form renders in a visible "not yet connected" state (no fake success); client-side
  Zod validation stays. `api.contact.ts` (console.log stub) is removed — Formspree removes
  the need for a Worker endpoint entirely.
- **OG share image**: generate programmatically (headless-browser render of a branded card,
  1200×630) so it ships working; Geoffrey can replace later
- **Résumé download**: button wired to `/resume.pdf` behind a data flag; ships hidden until
  Geoffrey adds the PDF (TODO list covers it)

## Section spec (per approved mockup)

1. **Hero** — centered: circular photo in animated conic ring + `online` badge, name,
   typed rotating line (4 phrases, data-driven), positioning line ("15+ years shipping
   systems that can't afford downtime…"), social row (GitHub, LinkedIn, Email), pill CTAs
   (Get in touch / Download résumé), scroll-down hint, floating shape field (`</>`, `>_`,
   dots, chips — amber/teal/blue/violet, gentle float, reduced-motion static)
2. **About** — bio paragraphs + quick-facts card (location, focus, availability, core stack,
   GitHub member since 2011) + 3 honest stat cards (15+ years, 10+ systems, 3 domains)
3. **Experience & Trainings** — two columns: experience cards (date chip + status chip
   ONLINE/SHIPPED/IN PROGRESS, role, org, summary, FE/BE stack line, colored left edge by
   status) and trainings/awards cards (NgMy 2019, JSConf/CSSConf 2015, TADHack PH 2014
   1st runner-up). All entries from existing data; gov-health dates = TODO marker
4. **Projects** — 3-col card grid: cover (per-project generated art, replaceable), title,
   one-liner, `▸ impact` line, tag pills, `access :: internal` chip where applicable,
   optional live/repo links. Gov health stays in the timeline only (dedup vs old projects list)
5. **Recognition** — compact 3-card strip (conferences + award)
6. **Contact** — left: pitch + big email + channel chips (GitHub/LinkedIn/résumé);
   right: form card — live Formspree submit once the id is set; visible
   "not yet connected ◊" state until then (never fake success)
7. **Footer** — © line + `● all systems online — geoff-ayap.site`

## Data model (`app/data/`)

- `profile.ts` — name, role, tagline, positioning, summary, email, github, linkedin,
  location, focus, availability, photo (`/img/gh-avatar.png` for now), resume flag
- `experience.ts` — role entries: period (string; TODO markers allowed), title, org, status
  enum (`online|shipped|in-progress`), summary, stack by layer (frontend/backend/infra, optional)
- `trainings.ts` — name, year, location, achievement?
- `projects.ts` — slug, name, summary, impact, tags, cover, links?, internal?
- `site.ts` — nav sections (anchor + label), typed phrases, stats, recognition,
  `formspreeId` (null until Geoffrey creates the Formspree form)
- `testimonials.ts` — optional, empty array today
- All parsed with Zod schemas in the same files; components import the parsed exports only

## Build sequence (commit per step)

1. Design tokens (theme vars, fonts self-hosted, base CSS)
2. Data layer move + Zod schemas (`app/data/`)
3. Layout/nav/footer + redirect routes
4. Hero (photo, typed line, shapes, CTAs)
5. About + stats
6. Experience & Trainings cards
7. Projects grid + covers
8. Recognition strip
9. Contact (+ Formspree-wired form, honest not-connected state until id added)
10. SEO/perf pass (meta, JSON-LD, OG image, sitemap fix, Lighthouse pass)
11. Tests + ESLint/Prettier + README/TODO list

## TODO slots left for Geoffrey (will ship marked, site works without them)

- Professional hero portrait (Gundam avatar stands in)
- Résumé PDF at `public/resume.pdf` (button hidden until added)
- Gov-health engagement dates (entry shows `dates tbd` chip)
- Optional per-project live/repo links and real covers
- OG share image replacement (generated one ships in the meantime)
- 3–4 typed role phrases (mockup phrases ship as defaults — reword freely)
- Contact form backend decision — DECIDED: Formspree. Remaining: create the form at
  formspree.io (free), paste the form id into `app/data/site.ts` → form goes live
