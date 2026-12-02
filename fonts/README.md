# Fonts for generated images

Static TTF instances of the site's two families, used where the browser's
self-hosted fonts aren't available:

- `app/api/og/route.tsx` — the social preview cards (Satori needs TTF, OTF, or
  WOFF data, not WOFF2).
- `scripts/brand-icons.py` — renders the favicon and app icons.

| File | Family | Weight |
|---|---|---|
| `Unbounded-Black.ttf` | Unbounded | 900 |
| `Unbounded-Bold.ttf` | Unbounded | 700 |
| `Inter-Regular.ttf` | Inter | 400 |
| `Inter-Medium.ttf` | Inter | 500 |

Latin subsets, from Fontsource's CDN. Both families are under the SIL Open
Font License 1.1; the licence texts are alongside (`OFL-*.txt`). The pages
themselves load the fonts through `next/font`, not from here.
