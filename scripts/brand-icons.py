#!/usr/bin/env python3
"""
Render the site's icons from the brand mark:

    python3 scripts/brand-icons.py

The mark is an ink "N" in Unbounded Black on a burnt-orange (#ff6b2c, Ember
a1) rounded tile — the same orange as the site's primary buttons and the same
corner shape as the bento tiles. Drawn from fonts/Unbounded-Black.ttf, so the
letterform is the site's own display face rather than a hand-built outline.

Writes, at the paths Next.js picks up by convention:
  app/icon.png        512×512, rounded, transparent corners (browser tabs)
  app/favicon.ico     16, 32, 48 px, rounded (legacy /favicon.ico requests)
  app/apple-icon.png  180×180, full-bleed square — iOS applies its own mask,
                      and a transparent corner would show up as black there

Each is rendered at 1024px and downsampled, so the glyph edges stay clean at
16px.
"""

from PIL import Image, ImageDraw, ImageFont

FONT = "fonts/Unbounded-Black.ttf"
ORANGE = (0xFF, 0x6B, 0x2C)  # ember a1
INK = (0x14, 0x0B, 0x05)  # ember ink — 6.9:1 on the orange
BIG = 1024
GLYPH = 0.62  # cap size as a share of the tile
RADIUS = 0.22  # corner radius as a share of the tile (~ the bento's 28px on a 128px tile)


def render(rounded: bool) -> Image.Image:
    im = Image.new("RGBA", (BIG, BIG), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle((0, 0, BIG - 1, BIG - 1), radius=round(BIG * RADIUS), fill=ORANGE + (255,))
    else:
        d.rectangle((0, 0, BIG, BIG), fill=ORANGE + (255,))
    font = ImageFont.truetype(FONT, round(BIG * GLYPH))
    left, top, right, bottom = d.textbbox((0, 0), "N", font=font)
    # Centre the glyph's ink box, not its advance box.
    d.text(((BIG - (right - left)) / 2 - left, (BIG - (bottom - top)) / 2 - top), "N", font=font, fill=INK + (255,))
    return im


def main() -> None:
    rounded = render(rounded=True)
    rounded.resize((512, 512), Image.LANCZOS).save("app/icon.png", optimize=True)
    rounded.resize((256, 256), Image.LANCZOS).save("app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    render(rounded=False).convert("RGB").resize((180, 180), Image.LANCZOS).save("app/apple-icon.png", optimize=True)
    print("wrote app/icon.png, app/favicon.ico, app/apple-icon.png")


if __name__ == "__main__":
    main()
