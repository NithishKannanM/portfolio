# Handoff: nithishkannanm.com

State of the portfolio as of 2 Dec 2026, for whoever picks it up next (a
person or an agent). README.md covers the design system in depth; this file is
the short version plus what's still owed.

## What it is

Nithish Kannan M's portfolio: an "O · Ember" bento homepage, project pages,
writing, two interactive lab explainers, About, Contact and a `/now` page.

- **Live:** https://nithishkannanm.com (Vercel, auto-deploys every push to `main`)
- **Repo:** github.com/NithishKannanM/portfolio (public)
- **Stack:** Next.js 16.3 (App Router), React 19.2, Tailwind v4, MDX via
  next-mdx-remote, zod-validated frontmatter, TypeScript.

## Running it

This checkout lives on an NTFS drive where `node_modules/.bin` shims fail with
"Exec format error", so call the tools through node:

```bash
node node_modules/next/dist/bin/next dev -p 3000      # dev
node node_modules/next/dist/bin/next build            # production build
node node_modules/next/dist/bin/next start -p 3100    # serve the build
node node_modules/typescript/bin/tsc --noEmit         # typecheck
node node_modules/eslint/bin/eslint.js                # lint
CHROME=/usr/bin/google-chrome-stable node probe.mjs http://localhost:3100   # reveal check
```

Stop a server with `fuser -k 3000/tcp`, not `pkill -f` (which kills its own
shell). Rebuilding while `next start` is running breaks the running server:
stop it first.

Contact form: copy `.env.example` to `.env.local` and fill the four
`EMAILJS_*` values. They must also be set in Vercel's project settings, and
nobody has yet confirmed a live test send. Send one from /contact to check.

## Where things live

| Path | What |
|---|---|
| `app/page.tsx` | Homepage bento (`main[data-bento]`) |
| `app/(site)/…` | Every other route: work, blog, lab, about, contact, now |
| `app/api/og/route.tsx` | Social preview cards (`kind=post/work/lab/site`); fonts read from `fonts/` by literal path |
| `app/api/contact` | Server-side EmailJS send |
| `components/ember/*` | Ember tiles, nav, buttons; `tile.tsx` holds the layout rules |
| `content/projects/*.mdx` | Project pages; frontmatter schema in `lib/content.ts` |
| `content/blog/*.mdx` | Posts, each with an `evidence` level (measured / simulated / reasoned / superseded) |
| `content/now.mdx` | The `/now` article |
| `lib/resume.ts` | Experience, skills, certifications for About |
| `lib/site.ts` | Name, URL, nav, socials, résumé path |
| `scripts/ascii-portrait.py` | Renders `public/portrait-ascii.webp` (`--og` also writes `app/api/og/portrait.jpg`) |
| `scripts/brand-icons.py` | Favicon and app icons |
| `_archive/` | The two previous site versions, kept on request; not routed, excluded from Tailwind |

## Updating content

- **/now:** edit `content/now.mdx`, then set `updated:` (quoted, `"yyyy-mm-dd"`)
  to the day's date; the page shows it. Keep "What I'm working on" current and
  move shipped work down into "What's built so far". Push to deploy.
- **A project:** edit its `.mdx`. Bad frontmatter fails the build on purpose.
- **A post:** new `.mdx` in `content/blog`; `draft: true` shows it only in dev.
- **Résumé PDF:** replace `public/Nithish_Kannan_M_Resume.pdf` and keep
  `lib/resume.ts` in step with it.

## Rules the owner has set

- No em dashes in visible text.
- No hackathon mentions anywhere on the site.
- Mad Monkey AI: "SDE (Backend) Intern", Oct 2026 – Present, database, APIs,
  AWS, Firebase. `/now` has the detailed account; keep pre-beta security
  fixes and anything that says what the unreleased app lacked off the site.
- adaptive-rag-router is **not** on PyPI; don't say it is.
- Every figure must trace to a source (a repo, a report, a README). Don't
  invent numbers or round them up.
- Don't commit the `.claude/skills` link changes or `Integrate the LightPillar.md`.
- Commit locally freely; push only when the owner asks.

## Quality bar used so far

Before each push: typecheck, lint, production build, then on the build an
axe (WCAG 2.1 AA) pass over every sitemap page at 1280 and 390px with zero
violations, zero console errors and no sideways scroll, plus a link check.
The scripts were throwaway (in a session scratchpad); recreate them with
playwright-core and axe-core if needed.

## What's next: the external review

A reviewer rated the site 9/10 and said to deepen the evidence rather than
polish the design. Their stale points: Plateau's "121 tests" (now 359; only
the August blog post still says 121) and Ring Zero's 90% vs 86% (that's the
400 MB row; the headline is 60% vs 50% at 200 MB).

Agreed plan, in order:

1. **MMU: put the measured numbers on the page.** The evaluation section names
   five metrics but shows none (a hidden "STILL OWED" comment marks the spot).
   The MMU repo already has the data in `reports/`: `ablate/` (dense-only,
   sparse-only, hybrid), `rerank/` and `select/`.
2. **Ring Zero: re-run the benchmark properly.** Today it's one 1,000-event
   simulated run, no repeats, raw results not committed. The repo has
   `benchmarking/benchmark_runner.py` and `ablation_runner.py`; LSApp is
   public. Run several seeds, report mean and spread, give the exact command,
   and say plainly it's a simulation (so "same hardware" doesn't apply). Use
   whatever the new runs give, even if the numbers move.
3. **"How it was measured" and "What didn't work"** sections on Ring Zero,
   MMU and Plateau, sourced from the repos and their commit history only.
   Plateau's README already has plenty.
4. **Architecture diagrams** for those three: input → processing →
   decision → output, in Ember styling.
5. **Plateau blog post:** a short "updated" note for 121 → 359 tests and the
   fact that only the similarity ceiling now calibrates per run (the novelty
   floor is fixed).

Other loose ends:

- Hidden "STILL OWED" notes in `adaptive-rag-router.mdx` (GitHub link, usage
  snippet) and `ex-mem.mdx` (FactConsolidation score, classifier P/R).
- `_archive/` still mentions the hackathon in five files, visible to anyone
  browsing the public repo.
- The plateau-breaker README's "Origins" names the hackathon; suggested
  rewording keeps the credit to AkulRanjan/Plateau-obs without it.
