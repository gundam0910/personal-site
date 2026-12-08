# geoff-ayap.site — Geoffrey Ayap's personal site

Single-page portfolio for Geoffrey Ayap (Senior Software Engineer, 15+ yrs, 98Labs Inc.)
built with React Router v7 (framework mode), TypeScript, Tailwind CSS 4, and Cloudflare
Workers. Design: light-first "systems log" — status chips, typed rotating line, honest
stats. Dark mode included (toggle + `prefers-color-scheme`).

## Quickstart

```bash
npm install
npm run dev        # http://localhost:5173
npm run verify     # typecheck + lint + tests + build
npm run deploy     # wrangler deploy (production)
```

## Editing site content (no component changes needed)

All content lives in **typed, Zod-validated files under `app/data/`** — edit these, never
the components. Invalid data fails loudly at build time.

| File                       | What's in it                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `app/data/profile.ts`      | Name, role, positioning line, summary, email, GitHub, LinkedIn, photo path, availability, `resumeReady` flag   |
| `app/data/site.ts`         | Typed rotating phrases, nav sections, the 3 stats, **`formspreeId`**                                           |
| `app/data/experience.ts`   | Role entries: period, status (`online` / `shipped` / `in-progress`), summary, stack by layer                   |
| `app/data/trainings.ts`    | Conferences & awards                                                                                          |
| `app/data/projects.ts`     | Project cards: summary, impact line, tags, `internal` flag, optional links                                     |
| `app/data/testimonials.ts` | Schema only — no section renders these yet; a future component would consume this file                        |

**Conventions:**

- `◊` and `dates tbd` mark unfilled content slots. Never invent metrics, dates, or quotes.
- Statuses drive the card accent colors and chips; keep them from the allowed enum.
- Light/dark tokens live in `app/app.css`; both themes must stay WCAG AA.

## TODO slots (fill these in)

1. **Gov-health dates** — confirm the engagement range and replace `"dates tbd"` in
   `app/data/experience.ts`.
2. **Typed phrases** — reword `site.typedPhrases` (3–4 lines you want to rotate).
3. **Project links** — add `links: [{ label, url }]` per project in `app/data/projects.ts`.
4. **OG share image** — a generated card ships at `public/og.png` (uses your portrait);
   replace with custom art anytime.

Done already: portrait (`public/img/geoffrey-portrait.webp`), résumé
(`public/resume.pdf`, `resumeReady: true`), Formspree (`formspreeId` set), Regan stack
line (from the risi-biz-web monorepo).

## Routes

- `/` — the single-page portfolio (hero → about → experience → projects → recognition → contact)
- `/about`, `/experience`, `/projects`, `/contact` — **301 redirects** to `/#about` etc.
  (old links keep working; sitemap lists only the canonical `/`)
- Unknown paths → 404

## Tooling

- `npm run verify` — typecheck (`tsc -b`) + ESLint + Vitest + production build
- Tests: Vitest + React Testing Library (`app/test/`), jsdom
- Fonts are self-hosted (woff2 subsets in `public/fonts/`, preloaded) — no Google Fonts CDN
- SEO: per-page title/description, canonical, Open Graph + Twitter card, JSON-LD `Person`,
  `public/sitemap.xml`, `public/robots.txt`

## Design doc & plan

- Spec: `docs/superpowers/specs/2026-12-08-portfolio-redesign-design.md`
- Implementation plan: `docs/superpowers/plans/2026-12-08-portfolio-redesign.md`
