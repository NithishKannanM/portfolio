# nithishkannanm.com

Portfolio and technical blog for Nithish Kannan M — AI systems engineer working
on memory, retrieval, and agent reliability.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind v4 · MDX · Motion ·
anime.js

---

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint
```

### Scroll-reveal probe

`npm run probe` drives a real browser over every route and asserts that no
`[data-reveal]` element is left at opacity 0 — under gradual scrolling, an
instant jump to the bottom, and viewport-sized hops. It guards a specific
regression; see the header of `lib/use-reveal.ts`. Needs a Chrome binary and a
server already running:

```bash
CHROME=/usr/bin/google-chrome npm run probe                        # against :3000
CHROME=/usr/bin/google-chrome npm run probe -- http://localhost:3100
```

---

## How content works

All content is MDX in `content/`. Frontmatter is validated with zod at read
time, so a typo fails the build loudly instead of rendering an empty section.

```
content/
  projects/*.mdx   → /work/[slug]
  blog/*.mdx       → /blog/[slug]
```

### Adding a project

```yaml
---
title: Project name
subtitle: One line, shown in mono under the title
period: Jan 2026 — Present      # optional
org: Where, if relevant          # optional
status: shipped | active | research
featured: true                   # shows as a panel rather than a row
order: 1                         # sort order
stack: [Python, FastAPI]
summary: >-
  Two or three sentences. Used on cards, in metadata, and in llms.txt.
metrics:
  - label: Warm rate
    value: 90
    unit: "%"
    baseline: 86                 # optional comparison point
    baselineLabel: App Standby Buckets
    better: higher               # higher | lower — drives delta colouring
    fill: 0.9                    # 0–1, drives the bar. omit if not proportional
    note: optional caption
links:
  github: https://…
  pypi: https://…
---
```

Metrics animate on scroll into view, but the real figure is what's rendered in
the HTML — the count-up only overwrites it once it actually plays. A metric
never shows a placeholder zero.

### Adding a post

```yaml
---
title: Post title
description: One or two sentences. Used for cards, meta description, and RSS.
date: "2026-08-04"     # quote it — bare dates parse as numbers in YAML
tags: [Retrieval, RAG]
draft: true            # visible in dev, hidden in production
evidence: reasoned     # measured | simulated | reasoned | superseded
supersededBy: slug     # required when evidence: superseded
---
```

**Drafts** appear in `npm run dev` and are excluded from production builds, the
sitemap, and RSS. Flip `draft: false` to publish.

**`evidence`** renders as a pill in the post header and on the blog index, and
defaults to `reasoned` — the weaker claim, so a post has to opt in to saying it
measured something. Use `measured` only when the post actually reproduces the
figures, and `simulated` when it shows figures from a modelled run rather than
a real system. What the three current posts still owe, and what to run to close it,
is in `BENCHMARKS.md`.

Available in MDX beyond standard markdown: `<Note>`, `<Figure>`, `<Compare>` /
`<Side>`, `<Results>`, and `<Todo>`. `<Results>` is the measured-results table;
it requires a `source` naming the script and commit that produced the figures,
and renders a visible error rather than a plausible-looking table if the rows
and columns disagree. Code fences support `title="file.py"`,
`showLineNumbers`, line ranges `{1,3-5}`, and `/word/` highlighting. Math uses
`$inline$` and `$$block$$`.

---

## Lab

`/lab` holds interactive explainers — one mechanism each, free and ungated.
They exist to be linked to: a good explainer for something people actually
search ("what does `k` do in RRF?") earns traffic for years in a way another
post does not.

Adding one: build the component under `components/lab/`, register it in
`components/mdx.tsx` so it can be embedded in the post it came from, add a page
at `app/lab/<slug>/page.tsx`, add an entry to `lib/lab.ts` — the index page,
sitemap, and `llms.txt` all read from there — and add the route to `ROUTES` in
`probe.mjs`, which is a hand-maintained list.

An instrument that makes a claim should compute it rather than assert it.
`rrf-lab.tsx` derives the crossover values it quotes; `psi-lab.tsx` sweeps every
threshold at module load and the prose reports what the sweep found. That way
editing the underlying data can't quietly turn the copy into a lie.

The scenarios in `rrf-lab.tsx` are constructed to isolate one behaviour each,
and the crossover values are quoted in the prose alongside them. If the rank
data changes, recompute the crossovers before trusting the copy.

---

## Design system

The site currently runs two looks, split by route group:

| Where | Look | Layout | Tokens |
|---|---|---|---|
| `/` (`app/page.tsx`) | **Ember** bento | its own nav, no footer | `ember-*` in `app/globals.css` |
| everything else (`app/(site)/…`) | **Instrument panel** | `app/(site)/layout.tsx` — `components/nav.tsx` + footer | the original `@theme` block |

`app/(site)` is a route group: it adds no URL segment, it only lets the inner
pages share a nav and footer the homepage doesn't use. Its layout is
`components/instrument-shell.tsx`, which is also where Geist is loaded.

**Each design loads its own fonts, and nothing loads fonts in the root
layout.** next/font preloads a font on every route whose module graph imports
it, and the root layout — plus a root `not-found.tsx`, which Next includes in
every route — is in all of them. Loading Geist there cost the homepage ~138 KB
of preloaded fonts it never paints. For the same reason the 404 lives at
`app/(site)/not-found.tsx`, reached through the `app/(site)/[...missing]`
catch-all, rather than at the app root. The homepage still fetches Geist, but
only after its load event, when Next prefetches the pages its nav links to.

### Ember (homepage)

Built from the approved `nithishkannanm-ember.html` handoff. Tiles live in
`components/ember/`:

- `tile.tsx` — `Tile` (the base), `AccentTile` (tones `a1`/`a2`/`a3`),
  `NeutralTile`, and `TileLink` / `SourceLink`, which keep every link at a
  44px minimum tap height.
- `hero-tile.tsx`, `plateau-tile.tsx` (the only client component — the
  baseline/Plateau toggle, `aria-pressed`, a polite live region),
  `reading-tile.tsx`, `contact-tile.tsx`, `ember-nav.tsx`, `grain.tsx`.
- `fonts.ts` — Unbounded (display) and Inter (body) through `next/font`:
  self-hosted, `display: swap`, metric-matched fallbacks, preloaded on the
  homepage only.

Tokens keep the handoff's names with an `ember-` prefix (`--bg` →
`--color-ember-bg` → `bg-ember-bg`, and so on); the full mapping and the
measured contrast ratios are in the comment above the block in
`app/globals.css`. Two rules there are worth knowing: inside an accent tile
the focus ring switches from amber to ink (amber on amber is invisible), and
the chrome name/"Say hi" gradient is the `text-chrome` utility. Its darkest
stop is lifted from the handoff's `#5a3a22` to `#8b5a35` so every band clears
the 3:1 large-text minimum.

`wide` tiles span two columns from 640px up and collapse to one below it —
a span-2 child in a single-column grid would scroll phones sideways. The
spinning badge and the 4px hover lift are both `motion-safe` only.

Every figure on the homepage is taken verbatim from the handoff's fact table
and the résumé. Don't re-word or round them without checking the source repos.

### Instrument panel (inner pages)

Tokens live in `app/globals.css` under the first `@theme`. Hairline borders,
never shadows; mono for labels and figures; tabular numerals everywhere
numeric; amber (`--color-signal`) used sparingly for live state and key
figures.

Motion is centralised in `lib/motion.ts` — nothing should hand-tune an easing.
Motion (motion.dev) handles the mobile nav; scroll reveals run through
`lib/use-reveal.ts`; anime.js drives the metric readouts.

Reduced motion is honoured at three levels: `useReducedMotion` gates every
Motion animation, anime timelines call `.complete()` to land on their final
frame instantly, and a CSS backstop in `globals.css` catches everything else.
A `<noscript>` override in the root layout makes animated content render in
its final state when JS is unavailable.

The previous homepage — including the scroll-driven hero trace — is preserved
in `_archive/instrument-panel/`.

---

## Deploying

### Vercel (primary)

1. Push to GitHub.
2. Import the repo in Vercel — the framework is auto-detected, no build config
   needed.
3. Add the four `EMAILJS_*` variables from `.env.example`, for Production,
   Preview, and Development. **None of them take the `NEXT_PUBLIC_` prefix** —
   that inlines a value into the client bundle, which is the leak the
   server-side contact route exists to close. Don't override `NODE_ENV` either;
   `lib/content.ts` reads it to keep drafts out of production.
4. Add the domain `nithishkannanm.com` and set `www` to redirect to apex.

### Render (fallback)

Deploy as a **Node web service**, not a static site:

- Build: `npm install && npm run build`
- Start: `npm run start`

A static export would drop `/api/og`, which generates social preview images at
request time.

---

## Generated routes

| Route | What it is |
|---|---|
| `/sitemap.xml` | All published routes; excludes drafts |
| `/robots.txt` | Points at the sitemap |
| `/rss.xml` | Published posts |
| `/llms.txt` | Structured site summary for AI crawlers |
| `/api/og` | Dynamic OG images — `?title=…&subtitle=…&kind=work\|post` |

---

## Things to keep current

- `public/Nithish_Kannan_M_Resume.pdf` — the downloadable résumé.
- `lib/resume.ts` — experience, education, skills, certifications. Kept in sync
  with the résumé by hand; it's the source for both `/` and `/about`.
- `lib/site.ts` — name, URL, email, social links, nav.
- `public/portrait-ascii.webp` — the ASCII portrait in the homepage hero (from
  1280px up). Regenerate it from a photo with
  `python3 scripts/ascii-portrait.py <photo> public/portrait-ascii.webp --cols 110 --crop x0,y0,x1,y1`;
  the photo itself stays out of the repo. A plain light studio background works
  best, since the background is found by flood-filling from the edges. If the
  output's size changes, update the `aspect-[…]` on the portrait in
  `components/ember/hero-tile.tsx`.

---

## Previous sites

Both are kept for reference and excluded from the build (`tsconfig.json`,
ESLint, and Tailwind's source scan all skip `_archive/`):

- `_archive/instrument-panel/` — this Next.js site as it was before the Ember
  homepage (commit `20fe6ba`), including the previous résumé PDF. See
  `ARCHIVE.md` there.
- `_archive/vite-portfolio/` — the original Vite + React single-page site.
