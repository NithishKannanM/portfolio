# Archived: "Instrument panel" site

A snapshot of the site as it stood at commit `20fe6ba` ("Link the MMU project
page to its repository"), taken before the homepage was rebuilt in the Ember
design.

It is a complete copy of the Next.js source: `app/`, `components/`, `lib/`,
`content/`, `public/` (including the previous résumé PDF), and the configs.
`README.md` in this folder is that version's own README.

It is not part of the build: the root `tsconfig.json`, ESLint config, and
Tailwind source scanning all exclude `_archive/`. To run it on its own, copy
this folder somewhere outside the repo and `npm install && npm run dev`.

Git history has the same thing — `git checkout 20fe6ba` — this folder just
keeps it browsable without leaving the current branch.
