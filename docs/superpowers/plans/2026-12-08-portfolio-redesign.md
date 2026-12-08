# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild geoff-ayap.site as a single-page, light-first "Pofology-hybrid" portfolio (approved v3 mockup) with the systems-log personality as small accents, keeping /about /experience /projects /contact as 301 redirects to section anchors.

**Architecture:** React Router v7 framework mode on Cloudflare Workers (unchanged shell). Content moves to Zod-validated typed modules in `app/data/`; sections become focused components composed by `routes/home.tsx`; a generic legacy-redirect route replaces the four page routes and the dead `/api/contact` stub. Visual tokens live as CSS variables in `app/app.css` (Tailwind 4 + DaisyUI kept, demoted).

**Tech Stack:** React Router 7.18, React 19, TypeScript strict, Tailwind CSS 4.1 + DaisyUI 5, Zod 4, Vitest 3 + React Testing Library 16 + jest-dom 6 (jsdom), ESLint 9 flat + Prettier 3.

**Spec:** `docs/superpowers/specs/2026-12-08-portfolio-redesign-design.md` (read it first — this plan argues from it)

## Global Constraints

- Palette tokens (exact hex, from the approved mockup):
  - light: `--bg:#f8f9fb; --bg-soft:#f1f3f7; --card:#ffffff; --ink:#191b22; --dim:#555b6b; --faint:#9298a7; --line:#e7e9ef; --amber:#f2a439; --amber-ink:#231502; --amber-text:#a96a0a; --teal:#14b8a6; --teal-text:#0b8276; --blue:#5aa0e6; --violet:#8b5cf6`
  - dark: `--bg:#0f1218; --bg-soft:#141821; --card:#181d27; --ink:#e9ecf2; --dim:#a7aec0; --faint:#737b8e; --line:#262c39; --amber:#f2a439; --amber-ink:#231502; --amber-text:#f2a439; --teal:#2dd4bf; --teal-text:#2dd4bf; --blue:#5aa9e6; --violet:#a78bfa`
  - shadows: light `0 14px 36px -22px rgba(25,27,34,.35)` / soft `0 8px 24px -18px rgba(25,27,34,.3)`; dark `0 16px 40px -20px rgba(0,0,0,.55)` / `0 10px 28px -18px rgba(0,0,0,.5)`
- Theme: attribute `data-theme="light"|"dark"` on `<html>`; storage key `site-theme`; first visit = `prefers-color-scheme: dark` honored, otherwise light; no-flash inline script before paint; SSR default `data-theme="light"`
- Fonts self-hosted woff2 (latin) in `public/fonts/`, `font-display: swap`, no Google Fonts CDN references anywhere after Task 1
- Content comes only from `app/data/*.ts` (never invented; unfilled slots render visible `◊`/`tbd` markers); components import parsed exports only
- `formspreeId: string | null` — when `null` the contact form renders a visible "not yet connected" state and must never show success
- Legacy routes `/about /experience /projects /contact` → HTTP **301** to `/#about` `/#experience` `/#projects` `/#contact`; unknown single-segment paths → 404
- TypeScript strict passes (`npm run typecheck`), build passes (`npm run build`) at every commit
- No `Co-Authored-By` trailer in any commit message (repo rule)
- Every commit message is a clear standalone sentence (user's brief: incremental commits per step)

## Review Focus

1. **Reduced motion** — with `prefers-reduced-motion: reduce`, the typed line must render the full first phrase statically and hero ring/shapes/mouse must not animate. (Pinned by TypedLine test, Task 4.)
2. **No fake success** — a form submit with `formspreeId: null`, or a failed POST, must never render a success message; failure suggests emailing directly. (Pinned by Contact tests, Task 11.)
3. **Redirect correctness** — legacy paths must be 301 (cacheable, SEO-correct) not 307, and unknown paths 404, not a blank client fallthrough. (Pinned by loader test, Task 12.)
4. **Theme flash/key drift** — the inline no-flash script, `ThemeToggle`, and DaisyUI theme names must all use `site-theme` + `light|dark`; a mismatch flashes the wrong theme on every visit. (Pinned by ThemeToggle test + grep step, Task 1/3.)
5. **Contrast in dark mode** — `--dim`/`--faint` text on `--card` must stay WCAG AA (4.5:1); chips use the `-text` variants (e.g. `--amber-text #f2a439` on dark card), never raw `--amber` for small text on light backgrounds. (Checked by grep/eyeball step, Task 1; no automated test.)

---

### Task 1: Design tokens, self-hosted fonts, base CSS

**Files:**

- Modify: `app/app.css` (rewrite)
- Modify: `app/root.tsx` (font preloads, @font-face-adjacent wiring, no-flash script, SSR default light)
- Create: `public/fonts/*.woff2` (9 files), `public/img/gh-avatar.jpg` (copy from `.superpowers/brainstorm/1597-1796705316/assets/gh-avatar.png` — the file is JPEG data; give it the `.jpg` name)

**Interfaces:**

- Produces: CSS variables listed in Global Constraints on `[data-theme="light"]` and `[data-theme="dark"]`; font families `--font-display:"Space Grotesk"`, `--font-sans:"IBM Plex Sans"`, `--font-mono:"IBM Plex Mono"`; utility classes used by all later components: `.wrap` (max-width 1080px, padding 0 24px), `.pill`+`.pill-solid`+`.pill-ghost`, `.chip` (+ `.t-on/.t-ship/.t-prog` color variants), `.sec`/`.sec-title` (with `.mark` amber marker-highlight on first word), `.stat`, `.xp-card` (+ `.c-on/.c-ship/.c-prog` left-edge colors), `.cover` `.c1…c6` generated art classes, `.tagrow`, `.recog`, `.chan`, `.mock`-free equivalents of every class in the v3 mockup stylesheet (port them verbatim, minus `.mock-note`)
- Produces: `@keyframes float, caret, pulse, spin, wheel` and the `prefers-reduced-motion: reduce` kill-switch block from the mockup

- [ ] **Step 1: Download font subsets**

Fetch the Google Fonts CSS for `Space Grotesk:wght@500;600;700`, `IBM Plex Sans:wght@400;500;600`, `IBM Plex Mono:wght@400;500` with a woff2-capable UA, extract the latin-subset woff2 URLs, download 9 files into `public/fonts/` named `space-grotesk-{500,600,700}.woff2`, `ibm-plex-sans-{400,500,600}.woff2`, `ibm-plex-mono-{400,500}.woff2`.

- [ ] **Step 2: Verify fonts landed**

Run: `ls public/fonts` → 9 non-empty `.woff2` files (each > 8KB).

- [ ] **Step 3: Rewrite `app/app.css`**

Keep the `@import "tailwindcss"` + DaisyUI plugin block but rename themes to `site-light` (default) / `site-dark` and set their `--color-*` vars from the palette above (base-100=card, base-200=bg-soft, base-content=ink, primary=amber, secondary=teal, etc.). Add all nine `@font-face` blocks (`font-display: swap`). Port the token blocks, keyframes, and every component class from the v3 mockup stylesheet. Delete `grid-bg`/`ledger` leftovers of the old dark console theme. No `@apply` where plain CSS with `var()` suffices.

- [ ] **Step 4: Rewrite `app/root.tsx` shell pieces**

`<html lang="en" data-theme="light">`; replace Google Fonts `<link rel="stylesheet">` with `<link rel="preload" as="font" crossOrigin="anonymous">` for `space-grotesk-700`, `ibm-plex-sans-400`, `ibm-plex-sans-500`, `ibm-plex-mono-500`; replace the no-flash script with:

```js
try {
	var s = localStorage.getItem("site-theme");
	var t =
		s === "light" || s === "dark"
			? s
			: matchMedia("(prefers-color-scheme: dark)").matches
				? "dark"
				: "light";
	document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
```

ErrorBoundary keeps its current shape but uses the new tokens.

- [ ] **Step 5: Verify no CDN references remain**

Run: `grep -r "fonts.googleapis\|fonts.gstatic" app/` → no matches.

- [ ] **Step 6: Verify build**

Run: `npm run typecheck && npm run build` → both pass.

- [ ] **Step 7: Commit** — `git add app/app.css app/root.tsx public/fonts public/img && git commit -m "Add light-first design tokens, self-hosted fonts, base stylesheet"`

### Task 2: Zod-validated data layer in `app/data/`

**Files:**

- Create: `app/data/profile.ts`, `app/data/site.ts`, `app/data/experience.ts`, `app/data/trainings.ts`, `app/data/projects.ts`, `app/data/testimonials.ts`
- Delete: `app/lib/data.ts` (contents migrated)
- Create: `app/test/setup.ts`, `app/test/data.test.ts`, `vitest.config.ts`
- Modify: `package.json` (add script `"test": "vitest run"`)

**Interfaces:**

- Produces (all parsed exports validated by Zod at module load — invalid data throws at import):
  - `profile`: `{ name:"Geoffrey Ayap", role:"Senior Software Engineer", tagline:"15+ years shipping systems that can't afford downtime.", positioning:"15+ years shipping systems that can't afford downtime — banking, government, and super-app work where correctness isn't negotiable.", summary (existing), email, github:"https://github.com/gundam0910", linkedin:"https://www.linkedin.com/in/geoff101/", location:"Philippines · UTC+8", focus:"Fintech · Govtech · Product", availability:"Open — remote / freelance", coreStack:"TS · React · Node · Laravel", githubSince:"2011", photo:"/img/gh-avatar.jpg", resumeReady:false }`
  - `site`: `{ typedPhrases: ["I build core banking systems","I build government platforms","I build super-app portals","I ship systems that stay up"], nav: [{id:"about",label:"About"},{id:"experience",label:"Experience"},{id:"projects",label:"Projects"},{id:"recognition",label:"Recognition"},{id:"contact",label:"Contact"}], stats: [{label:"Years in production",value:"15+"},{label:"Systems shipped & kept running",value:"10+"},{label:"Domains — banking · gov · retail",value:"3"}], formspreeId: null }`
  - `experience.roles`: array ordered current-first: `{ org:"98Labs Inc.", title:"Senior Software Engineer", project:"PICK.A.ROO Merchant Portal", period:"2025 – present", status:"in-progress", summary (existing PICK.A.ROO text), stack:{frontend:"React · Next.js", backend:"Node.js"} }`; `{ org:"Metrobank", title:"Core Banking & Tellering System", period:"2021 – 2024", status:"online", summary (existing), stack:{frontend:"React · TypeScript", backend:"Node.js · PostgreSQL"} }`; `{ org:"Philippine Government", title:"National Health Digitalization", period:"dates tbd", status:"shipped", summary (existing), stack:{frontend:"TypeScript", backend:"PHP (Laravel) · PostgreSQL"} }` — `status` z.enum `["online","shipped","in-progress"]`
  - `trainings`: the existing 3 entries `{name, year, location, achievement?}`
  - `projects`: the 6 non-gov entries `{ slug, name, summary, impact, tags[], internal? }` — summaries/impacts exactly as in the v3 mockup cards; `internal:true` only on `core-banking-tellering`; `links` omitted (TODO slot) so schema: `links: z.array(z.object({label,url})).optional()`
  - `testimonials`: `[]` typed as `Testimonial[]` with schema `{name, title, quote}` — empty array today
- Note: `stats` is a plain data list (not vanity counters) — keep exactly these three.

- [ ] **Step 1: Write failing tests** (`app/test/data.test.ts`) — assert `profile.github === "https://github.com/gundam0910"`; `site.formspreeId === null`; `experience.roles.length === 3` with statuses `["in-progress","online","shipped"]` in order; `trainings` years `[2019,2015,2014]`; `projects.length === 6`, exactly one `internal`, gov slug absent; `testimonials.length === 0`; and each module's `Schema.safeParse` on a deliberately wrong value fails (e.g. `status:"DEPRECATED"` rejected). Plus `app/test/setup.ts`: `import "@testing-library/jest-dom/vitest";` and a `matchMedia` stub returning `{matches:false, addEventListener(){}, removeEventListener(){}, addListener(){}, removeListener(){}, dispatchEvent(){ return false; }}`.
- [ ] **Step 2: Add vitest.config.ts** — `test: { environment: "jsdom", setupFiles: ["./app/test/setup.ts"], css: false }`; add `"test": "vitest run"` script; install dev deps `vitest jsdom @testing-library/react @testing-library/jest-dom`.
- [ ] **Step 3: Run** `npm run test` → FAIL (modules don't exist).
- [ ] **Step 4: Implement** the six data modules + delete `app/lib/data.ts`. Migrate all existing copy verbatim from it; invent nothing.
- [ ] **Step 5: Run** `npm run test` → PASS; `npm run typecheck` → pass.
- [ ] **Step 6: Commit** — `git add -A && git commit -m "Move content to Zod-validated data modules in app/data"`

### Task 3: ThemeToggle + icons

**Files:**

- Modify: `app/components/ThemeToggle.tsx` (new key/behavior)
- Create: `app/components/icons.tsx` (move `GithubMark`, `LinkedinMark` from Footer; add `MailIcon` solid envelope)

**Interfaces:**

- Produces: `ThemeToggle()` — button, `aria-label="Toggle light / dark theme"`, glyph `☾` when dark / `☼` when light; reads+writes `site-theme` with the same fallback logic as root's script; `icons.tsx` exports `GithubMark()`, `LinkedinMark()`, `MailIcon()` (24px viewBox, `fill="currentColor"`, `aria-hidden`)

- [ ] **Step 1: Write failing test** (`app/test/theme-toggle.test.tsx`) — render with `data-theme="light"`; fire click → `document.documentElement.getAttribute("data-theme") === "dark"` and `localStorage["site-theme"] === "dark"`; click again → back to `"light"`.
- [ ] **Step 2: Run** `npx vitest run app/test/theme-toggle` → FAIL.
- [ ] **Step 3: Implement** ThemeToggle (port logic from current file, change key/values) and icons module; update `Footer.tsx` imports.
- [ ] **Step 4: Run** test → PASS; `npm run typecheck` → pass.
- [ ] **Step 5: Verify no old theme names remain:** `grep -r "ledger-theme\|ledger-dark\|ledger-light" app/` → no matches.
- [ ] **Step 6: Commit** — `git commit -m "Update theme toggle to site-theme key; extract shared icons"`

### Task 4: TypedLine

**Files:**

- Create: `app/components/TypedLine.tsx`
- Test: `app/test/typed-line.test.tsx`

**Interfaces:**

- Produces: `TypedLine({ phrases }: { phrases: string[] })` — `<p class="typed-line">` with `>` prompt, typed text span, blinking caret span. JS typewriter (type 50ms/char, pause 1900ms, delete 26ms/char, 420ms between phrases). When `matchMedia("(prefers-reduced-motion: reduce)").matches` → render `phrases[0]` static, no timers.

- [ ] **Step 1: Write failing tests** — (a) default: renders `phrases[0]` (assert text content contains first phrase); (b) with a stubbed `matchMedia` returning `matches:true`: renders exactly `phrases[0]` and never changes after `await new Promise(r=>setTimeout(r,120))`.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** (use `setTimeout` chain stored in a ref; clear on unmount).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** — `git commit -m "Add reduced-motion-aware typed rotating line"`

### Task 5: Header, Footer, PageLayout

**Files:**

- Modify: `app/components/Header.tsx`, `app/components/Footer.tsx`, `app/components/PageLayout.tsx`
- Test: `app/test/chrome.test.tsx`

**Interfaces:**

- Consumes: `site.nav`, `profile`, icons, ThemeToggle
- Produces: `PageLayout({children})` — skip-to-content link (`href="#main"`, visually-hidden until focus), sticky `Header` (logo `Geoffrey.` with amber dot → `#top`; nav = anchor links from `site.nav` (`/#<id>`); ThemeToggle), centered `Footer` (`© {year} Geoffrey Ayap · built with React Router` + `● all systems online — geoff-ayap.site`)

- [ ] **Step 1: Write failing tests** — PageLayout renders skip link + `<main id="main">`; Header renders all 5 nav labels with `href="/#about"` etc., and the GitHub link… (header has no social links — assert logo + nav + toggle button only); Footer renders `all systems online` and year.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS + typecheck.
- [ ] **Step 5: Commit** — `git commit -m "Rebuild header, footer, page shell for single-page layout"`

### Task 6: Hero

**Files:**

- Create: `app/components/Hero.tsx`
- Test: `app/test/hero.test.tsx`

**Interfaces:**

- Consumes: `profile`, `site.typedPhrases`, `TypedLine`, icons
- Produces: `<section class="hero" aria-label="Introduction" id="top">` — avatar (conic ring wrapper, `<img src={profile.photo} alt="Geoffrey Ayap">`, `online` badge), `<h1>Geoffrey Ayap</h1>`, `TypedLine`, positioning line (`profile.positioning`, bold `15+ years` via `<b>`), social row (GitHub/LinkedIn/Email with real hrefs from `profile`, `target="_blank" rel="noreferrer"`), CTAs (`Get in touch` → `#contact`, `Download résumé` rendered only when `profile.resumeReady` is true — defined in Task 2, so hidden today), scroll hint + floating shapes (`aria-hidden`)

- [ ] **Step 1: Write failing tests** — h1 text; avatar img has alt + `src="/img/gh-avatar.jpg"`; GitHub anchor href exact; résumé button absent (resumeReady false); shapes container `aria-hidden`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS + typecheck.
- [ ] **Step 5: Commit** — `git commit -m "Add hero section with typed line, avatar, social links"`

### Task 7: About

**Files:**

- Create: `app/components/About.tsx`
- Test: `app/test/about.test.tsx`

**Interfaces:**

- Consumes: `profile`, `site.stats`
- Produces: `<section id="about" class="sec">` — `sec-title` (`About` marked + ` Me`), 3 bio paragraphs (copy from the v3 mockup about section verbatim), quick-facts card (rows: Location / Focus / Availability (pulsing dot) / Core stack / GitHub `member since {profile.githubSince}`), stats-row (3 `.stat` cards from `site.stats`)

- [ ] **Step 1: Write failing tests** — `#about` present; facts card contains `Philippines · UTC+8` and `member since 2011`; stats render `15+`/`10+`/`3`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS + typecheck.
- [ ] **Step 5: Commit** — `git commit -m "Add about section with quick facts and honest stats"`

### Task 8: Experience + Trainings two-column

**Files:**

- Create: `app/components/Experience.tsx`
- Test: `app/test/experience.test.tsx`

**Interfaces:**

- Consumes: `experience.roles`, `trainings`
- Produces: `<section id="experience" class="sec">` — `sec-title` (`Experiences` marked + `& Trainings`), left column `Experience · systems_log`: one `.xp-card` per role with status→class map `{"online":"c-on","shipped":"c-ship","in-progress":"c-prog"}`, chip label map `{"online":"online","shipped":"shipped","in-progress":"in progress"}`, period text (render verbatim — `dates tbd` shows as-is with `◊`), title, org (`<b>{org}</b> · {title}`), summary, stack line (`<b>FE</b> {frontend}` / `<b>BE</b> {backend}` when present); right column: trainings as compact cards (year chip; TADHack gets award chip `1st runner-up` with dot)

- [ ] **Step 1: Write failing tests** — 3 role cards; statuses/classes correct (`c-prog` on 98Labs card); text `dates tbd` appears; `React · Next.js` appears; trainings column has 3 entries and `1st runner-up` chip.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS + typecheck.
- [ ] **Step 5: Commit** — `git commit -m "Add experience and trainings card columns with status chips"`

### Task 9: Projects grid

**Files:**

- Create: `app/components/Projects.tsx`
- Test: `app/test/projects.test.tsx`

**Interfaces:**

- Consumes: `projects`
- Produces: `<section id="projects" class="sec">` — `sec-title` (`Selected` marked + ` Work`), grid of `.proj` cards: cover (`art-id` label `art_00{index+1} · ◊`), name, summary, `▸ {impact}` line (CSS `::before` provides the arrow — text node is just `impact`), tag pills, `access :: internal` chip when `internal`, links row only when `links` present (none today). Cover class cycle: `["c1","c2","c3","c4","c5","c6"]` by index.

- [ ] **Step 1: Write failing tests** — 6 articles; `PICK.A.ROO Merchant Portal` present; exactly one `access :: internal`; every impact line present (assert one exact: `handover-ready — docs + KT for the next team`).
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS + typecheck.
- [ ] **Step 5: Commit** — `git commit -m "Add projects card grid with generated covers and impact lines"`

### Task 10: Recognition strip

**Files:**

- Create: `app/components/Recognition.tsx`
- Test: `app/test/recognition.test.tsx`

**Interfaces:**

- Consumes: `trainings`
- Produces: `<section id="recognition" class="sec">` — `sec-title` (`Conferences` marked + `& Awards`), 3 `.recog` cards (year, name, location; award pill on TADHack)

- [ ] **Step 1: Write failing test** — 3 cards, `NgMy — Angular Malaysia` present, award pill text `1st runner-up` present exactly once.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS + typecheck.
- [ ] **Step 5: Commit** — `git commit -m "Add recognition strip for conferences and awards"`

### Task 11: Contact + Formspree

**Files:**

- Create: `app/components/Contact.tsx`
- Test: `app/test/contact.test.tsx`

**Interfaces:**

- Consumes: `profile`, `site.formspreeId`, zod
- Produces: `<section id="contact" class="sec">` — left: lede `Let's talk about something that can't afford downtime.`, copy, big mailto link, channel chips (GitHub/LinkedIn real hrefs; `Résumé ↓ ◊` only when `resumeReady`); right: form card. Behavior: `formspreeId === null` → inputs rendered `disabled`, submit button disabled-equivalent, visible badge `not yet connected ◊` (never any success text). With an id: client Zod validation (`name ≥2`, valid email, message ≥10), POST JSON to `https://formspree.io/f/${id}`; `idle|submitting|success|error` states; success text `Message sent — I'll get back to you soon.`; error text suggests emailing `{profile.email}` directly. Keep `noValidate` + inline field errors like the current contact page.

- [ ] **Step 1: Write failing tests** — (a) null id: badge text present, submit disabled, no "sent" text; (b) validation: submit with empty fields renders field errors (stub `fetch` with `vi.fn()` and assert it was **not** called); (c) happy path with `formspreeId:"testid"` (pass as prop override): fetch called once with URL `https://formspree.io/f/testid`, success message renders.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** (`Contact` accepts optional `formspreeIdOverride?: string` for tests; default from `site`). **Step 4: Run** → PASS + typecheck.
- [ ] **Step 5: Commit** — `git commit -m "Add contact section with honest Formspree-wired form"`

### Task 12: Home composition + SEO

**Files:**

- Modify: `app/routes/home.tsx` (rewrite as composer), `app/root.tsx` (skip-link target is in PageLayout; nothing else)
- Modify: `public/sitemap.xml` (fix namespace `http://www.sitemaps.org/schemas/sitemap/0.9`, single URL `/`)
- Create: `public/og.png` (1200×630)
- Test: `app/test/home.test.tsx`

**Interfaces:**

- Consumes: all section components
- Produces: `Home` renders `<PageLayout>` with Hero, About, Experience, Projects, Recognition, Contact in order. `meta()` returns: title `Geoffrey Ayap — Senior Software Engineer`; description `profile.positioning`; `og:title`, `og:description`, `og:type website`, `og:url https://geoff-ayap.site/`, `og:image https://geoff-ayap.site/og.png`, `og:image:width 1200`, `og:image:height 630`, `twitter:card summary_large_image` + twitter title/description/image; `links()` returns `canonical` → `https://geoff-ayap.site/`. JSON-LD `Person` script rendered in component: `{ "@context":"https://schema.org", "@type":"Person", name, jobTitle, url:"https://geoff-ayap.site/", sameAs:[github, linkedin], email }`.
- OG image generation: write a temporary HTML card (1200×630, dark `--bg` background, name, positioning line, amber/teal accents, avatar circle), screenshot at exactly 1200×630 with the Playwright MCP browser into `public/og.png`, delete the temp file.

- [ ] **Step 1: Write failing tests** — `Home.meta({} as Route.MetaArgs)` array contains `og:image` + canonical-correct values; rendering `<Home/>` in `MemoryRouter` has all five section ids + `<h1>Geoffrey Ayap</h1>`; JSON-LD script with `"@type":"Person"` present.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** home + meta + sitemap fix; generate `public/og.png` via Playwright screenshot. **Step 4: Run** → PASS; verify og.png: `file public/og.png` → PNG 1200×630.
- [ ] **Step 5: Commit** — `git commit -m "Compose single-page home with SEO meta, JSON-LD, OG image; fix sitemap namespace"`

### Task 13: Route swap + redirects + cleanup

**Files:**

- Modify: `app/routes.ts`
- Create: `app/routes/legacy-redirects.ts`
- Delete: `app/routes/about.tsx`, `app/routes/experience.tsx`, `app/routes/projects.tsx`, `app/routes/contact.tsx`, `app/routes/api.contact.ts`, `app/welcome/` (unused template leftovers), `app/components/SystemLedger.tsx`
- Test: `app/test/redirects.test.ts`

**Interfaces:**

- Consumes: nothing
- Produces: routes `index("routes/home.tsx")` + `route(":legacy", "routes/legacy-redirects.ts")`; `loader({params})` maps `{about,experience,projects,contact}` → `redirect("/#"+id, 301)`, anything else → `throw new Response("Not Found", {status:404})`

- [ ] **Step 1: Write failing tests** — loader returns Response with `status 301` and `Location "/#about"` (each of the 4); unknown `params.legacy:"nope"` → 404. Call the loader directly with a minimal stub object.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** route file + routes.ts swap + deletions. **Step 4: Run** full suite + `npm run typecheck && npm run build` → pass.
- [ ] **Step 5: Commit** — `git commit -m "Redirect legacy routes to home anchors; remove dead pages and api stub"`

### Task 14: ESLint + Prettier + README + TODO list

**Files:**

- Create: `eslint.config.js`, `.prettierrc`
- Modify: `package.json` (`"lint": "eslint app", "format": "prettier --write .", "verify": "npm run typecheck && npm run lint && npm run test && npm run build"`), `README.md`
- Dev deps: `eslint @eslint/js typescript-eslint eslint-plugin-react-hooks globals prettier`

**Interfaces:**

- Produces: flat ESLint config (`js.configs.recommended`, `typescript-eslint.recommended`, `reactHooks`, browser globals; ignores `build`, `.react-router`, `.superpowers`, `node_modules`); `.prettierrc` `{ "useTabs": true, "printWidth": 100, "singleQuote": false }` (repo uses tabs); README gains "Editing site content" section (what lives in each `app/data/` file, the ◊/tbd convention, theme notes) and the TODO list below.

- [ ] **Step 1: Install deps, add configs + scripts.**
- [ ] **Step 2: Run** `npm run format && npm run lint` → zero errors (fix what surfaces).
- [ ] **Step 3: Run** `npm run verify` → all green.
- [ ] **Step 4: Write README section + TODO list**: professional hero portrait (replace `public/img/gh-avatar.jpg` + `profile.photo`), résumé PDF (`public/resume.pdf` + set `resumeReady:true`), gov-health dates (`app/data/experience.ts` period), Formspree id (`site.formspreeId`), typed phrases rewording, OG image replacement, optional project links.
- [ ] **Step 5: Commit** — `git commit -m "Add lint/format tooling, verify script, content-editing README and TODO list"`

### Task 15: Push + deploy + live check

**Files:** none (operational)

- [ ] **Step 1:** `npm run verify` once more → all green.
- [ ] **Step 2:** `git push origin main`.
- [ ] **Step 3:** `npm run deploy` (wrangler deploy).
- [ ] **Step 4:** Verify live: `curl -s -o /dev/null -w "%{http_code}" https://geoff-ayap.site/` → 200; `curl -sI https://geoff-ayap.site/about` → `301` with `location: /#about`; `curl -s https://geoff-ayap.site/sitemap.xml | grep sitemaps.org` → match.
- [ ] **Step 5:** Report live URL to Geoffrey for a real-browser review (desktop + phone), and hand over the TODO list.
