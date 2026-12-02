#!/usr/bin/env python3
"""
Render a portrait photo as ASCII art in the Ember palette.

    python3 scripts/ascii-portrait.py <photo> [out.webp] [--cols 64] [--preview out.png]

The original photograph is only read, never copied into the repo: what ships is
the rendered characters (public/portrait-ascii.webp by default).

How it works
  1. Background. The studio backdrop is light and nearly grey, so it is found by
     flood-filling from the photo's border across light, low-saturation pixels.
     Only the region connected to the edge is removed, so the light lenses of
     the glasses, surrounded by face, survive.
  2. Grid. The subject is averaged into cells shaped like one monospace glyph
     (JetBrains Mono's advance × line height), so the portrait keeps its
     proportions once set in characters.
  3. Tone. Lighter areas get denser glyphs, so the face reads on a dark page.
     Dark areas (hair, shirt) keep a faint floor of "." and ":" so the
     silhouette doesn't vanish. Contrast is stretched within the subject only.
  4. Colour. Each glyph takes an Ember colour by its tone: deep copper for the
     dimmest, then burnt orange (a1), amber (a2), and cream (a3) at the top.
  5. Output. Glyphs drawn on a transparent background at 2.5× the display
     size, saved as WebP.
"""

import argparse
from collections import deque

import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONT = "/usr/share/fonts/TTF/JetBrainsMono-Bold.ttf"
RAMP = " .:-=+*#%@"  # sparse → dense

# Ember tones, dim → bright. a1 / a2 / a3 are the page's accent tokens; the
# first two are darker copper steps so low tones recede into the tile.
PALETTE = [
    (0.00, (0x5A, 0x3A, 0x22)),  # deep copper (the chrome gradient's dark stop)
    (0.30, (0x9C, 0x4A, 0x1E)),  # dark burnt orange
    (0.55, (0xFF, 0x6B, 0x2C)),  # a1 burnt orange
    (0.78, (0xFF, 0xC2, 0x4B)),  # a2 amber
    (1.00, (0xF1, 0xE6, 0xD2)),  # a3 cream
]


def colour_for(t: float) -> tuple[int, int, int]:
    for (t0, c0), (t1, c1) in zip(PALETTE, PALETTE[1:]):
        if t <= t1:
            f = 0 if t1 == t0 else (t - t0) / (t1 - t0)
            return tuple(round(a + (b - a) * f) for a, b in zip(c0, c1))
    return PALETTE[-1][1]


def background_mask(rgb: np.ndarray) -> np.ndarray:
    """True where the pixel is backdrop connected to the image border."""
    f = rgb.astype(np.float32) / 255
    mx, mn = f.max(axis=2), f.min(axis=2)
    lum = 0.2126 * f[..., 0] + 0.7152 * f[..., 1] + 0.0722 * f[..., 2]
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    candidate = (lum > 0.74) & (sat < 0.10)

    h, w = candidate.shape
    seen = np.zeros_like(candidate)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if candidate[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if candidate[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and candidate[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                q.append((ny, nx))
    return seen


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("photo")
    ap.add_argument("out", nargs="?", default="public/portrait-ascii.webp")
    ap.add_argument("--cols", type=int, default=96)
    ap.add_argument(
        "--crop",
        default="0.07,0.04,0.94,0.84",
        help="x0,y0,x1,y1 as fractions of the photo; default is head and shoulders",
    )
    ap.add_argument("--edge", type=float, default=0.55, help="how much edges darken (0 = none)")
    ap.add_argument("--local", type=float, default=1.6, help="local-contrast boost before equalising")
    ap.add_argument("--font-px", type=int, default=24, help="glyph size in the rendered image")
    ap.add_argument("--line", type=float, default=1.15, help="line height, in em")
    ap.add_argument("--preview", help="also write a PNG on the page colour, for review")
    ap.add_argument(
        "--og",
        help="also write the social card's copy (e.g. app/api/og/portrait.jpg): 560px tall, "
        "flattened onto the tile colour as JPEG, since Satori can't read WebP",
    )
    args = ap.parse_args()

    img = Image.open(args.photo).convert("RGB")
    W0, H0 = img.size
    x0, y0, x1, y1 = (float(v) for v in args.crop.split(","))
    img = img.crop((round(x0 * W0), round(y0 * H0), round(x1 * W0), round(y1 * H0)))
    rgb = np.asarray(img)
    bg = background_mask(rgb)
    raw = (0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]) / 255

    # Local contrast first: subtract a wide box blur (unsharp mask), so detail
    # inside the face — eyes, frames, beard — isn't flattened by the large
    # dark/light split between hair and skin.
    def box(a: np.ndarray, r: int) -> np.ndarray:
        p = np.pad(a, r + 1, mode="edge")
        ii = p.cumsum(0).cumsum(1)
        k = 2 * r + 1
        return (ii[k:, k:] - ii[:-k, k:] - ii[k:, :-k] + ii[:-k, :-k])[: a.shape[0], : a.shape[1]] / (k * k)

    detail = raw + args.local * (raw - box(raw, 18))

    # Then equalise across the subject (rank transform), so the tones spread
    # over the whole ramp instead of piling onto one glyph.
    subj_vals = np.sort(detail[~bg])
    lum = np.searchsorted(subj_vals, detail) / max(len(subj_vals) - 1, 1)

    # Edges (Sobel on a lightly blurred copy) darken the tone a little, so the
    # glasses, eyes, and jaw keep outlines once averaged into cells.
    blur = raw.copy()
    for _ in range(2):
        blur[1:-1, 1:-1] = (
            blur[:-2, 1:-1] + blur[2:, 1:-1] + blur[1:-1, :-2] + blur[1:-1, 2:] + blur[1:-1, 1:-1]
        ) / 5
    gx = np.zeros_like(blur)
    gy = np.zeros_like(blur)
    gx[1:-1, 1:-1] = (
        blur[:-2, 2:] + 2 * blur[1:-1, 2:] + blur[2:, 2:]
        - blur[:-2, :-2] - 2 * blur[1:-1, :-2] - blur[2:, :-2]
    )
    gy[1:-1, 1:-1] = (
        blur[2:, :-2] + 2 * blur[2:, 1:-1] + blur[2:, 2:]
        - blur[:-2, :-2] - 2 * blur[:-2, 1:-1] - blur[:-2, 2:]
    )
    edge = np.hypot(gx, gy)
    edge[bg] = 0
    edge = np.clip(edge / max(np.percentile(edge[~bg], 97), 1e-6), 0, 1)
    lum = lum * (1 - args.edge * edge)

    font = ImageFont.truetype(FONT, args.font_px)
    adv = font.getlength("M")
    line_px = args.font_px * args.line
    h, w = lum.shape
    cell_w = w / args.cols
    cell_h = cell_w * (line_px / adv)
    rows = int(h / cell_h)

    # Per-cell tone and how much of the cell is subject rather than backdrop.
    tone = np.zeros((rows, args.cols))
    cover = np.zeros((rows, args.cols))
    for r in range(rows):
        y0, y1 = int(r * cell_h), int((r + 1) * cell_h)
        for c in range(args.cols):
            x0, x1 = int(c * cell_w), int((c + 1) * cell_w)
            subj = ~bg[y0:y1, x0:x1]
            cover[r, c] = subj.mean()
            if subj.any():
                tone[r, c] = lum[y0:y1, x0:x1][subj].mean()

    # Stretch contrast across the subject only (2nd–98th percentile).
    vals = tone[cover > 0.5]
    lo, hi = np.percentile(vals, 2), np.percentile(vals, 98)
    norm = np.clip((tone - lo) / max(hi - lo, 1e-6), 0, 1)

    out = Image.new("RGBA", (round(args.cols * adv), round(rows * line_px)), (0, 0, 0, 0))
    draw = ImageDraw.Draw(out)
    for r in range(rows):
        for c in range(args.cols):
            if cover[r, c] < 0.5:
                continue
            t = norm[r, c]
            # Floor: dark subject areas still get a faint glyph.
            i = max(1, min(len(RAMP) - 1, round(t * (len(RAMP) - 1))))
            ch = RAMP[i]
            draw.text((c * adv, r * line_px), ch, font=font, fill=colour_for(t) + (255,))

    out.save(args.out, "WEBP", quality=90, method=6)
    print(f"{args.out}: {out.size[0]}x{out.size[1]} px, {args.cols}x{rows} glyphs")

    if args.og:
        h = 560
        w = round(out.size[0] * h / out.size[1])
        card = Image.new("RGBA", (w, h), (0x1A, 0x15, 0x12, 255))  # ember tile colour
        card.alpha_composite(out.resize((w, h), Image.LANCZOS))
        card.convert("RGB").save(args.og, "JPEG", quality=82, optimize=True, progressive=True)
        print(f"og: {args.og} ({w}x{h})")

    if args.preview:
        page = Image.new("RGBA", out.size, (0x1A, 0x15, 0x12, 255))  # ember tile colour
        page.alpha_composite(out)
        page.convert("RGB").save(args.preview)
        print(f"preview: {args.preview}")


if __name__ == "__main__":
    main()
