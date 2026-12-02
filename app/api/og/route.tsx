import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

/**
 * Social preview cards, 1200×630, in the Ember design.
 *
 *   /api/og                                   the site card: name + portrait
 *   /api/og?title=…&subtitle=…&kind=post      a post
 *   /api/og?title=…&subtitle=…&kind=work      a project
 *   /api/og?title=…&subtitle=…&kind=lab       a lab instrument
 *
 * Node runtime so the fonts can be read off disk. Satori needs TTF, OTF, or
 * WOFF data, so the static TTFs are vendored in fonts/ (see fonts/README.md);
 * next.config.ts traces them, and the portrait, into the deployed function.
 */
export const runtime = "nodejs";

// Read once at module scope — they don't depend on the request. Each path is
// a literal on purpose: a helper taking the path as a variable makes the file
// tracer give up and bundle the whole project into the function.
const fonts = {
  black: readFileSync(join(process.cwd(), "fonts/Unbounded-Black.ttf")),
  bold: readFileSync(join(process.cwd(), "fonts/Unbounded-Bold.ttf")),
  regular: readFileSync(join(process.cwd(), "fonts/Inter-Regular.ttf")),
  medium: readFileSync(join(process.cwd(), "fonts/Inter-Medium.ttf")),
};
/** The ASCII portrait, flattened onto the tile colour (Satori can't read
 *  WebP, and a JPEG on the known ground is a fraction of the PNG's size). */
const portrait = `data:image/jpeg;base64,${readFileSync(
  join(process.cwd(), "app/api/og/portrait.jpg"),
).toString("base64")}`;

/** The Ember tokens from app/globals.css. */
const c = {
  bg: "#0f0c0a",
  tile: "#1a1512",
  line: "#362b22",
  fg: "#f4ece0",
  dim: "#d9cebf",
  muted: "#bfb2a2",
  link: "#ffb36b",
  a1: "#ff6b2c",
  a2: "#ffc24b",
  a3: "#f1e6d2",
};

/** The copper chrome on the name and "Say hi", as on the site. */
const chrome =
  "linear-gradient(180deg, #fff6e8 0%, #f0c79a 38%, #8b5a35 52%, #ffe2bf 70%, #c08a5a 100%)";

const KIND_LABEL: Record<string, string> = {
  post: "Writing",
  work: "Work",
  lab: "Lab",
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kind = searchParams.get("kind") ?? "site";
  const isSite = kind === "site" || !searchParams.get("title");
  const title = (searchParams.get("title") ?? site.name).slice(0, 110);
  const subtitle = (searchParams.get("subtitle") ?? site.tagline).slice(0, 90);

  // Unbounded is wide; step the size down with length so long post titles
  // still fit in three lines.
  const titleSize = title.length <= 36 ? 72 : title.length <= 64 ? 58 : 48;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: c.bg,
          padding: 36,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            background: c.tile,
            border: `2px solid ${c.line}`,
            borderRadius: 40,
            padding: "48px 56px",
            overflow: "hidden",
          }}
        >
          {isSite ? (
            // Rises from the tile's bottom edge, as in the homepage hero.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={portrait}
              width={480}
              height={560}
              style={{ position: "absolute", right: 40, bottom: 0 }}
              alt=""
            />
          ) : null}

          {/* Top: monogram, and the section as a pill */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "Unbounded", fontWeight: 700, fontSize: 30, color: c.fg }}>
              NKM
            </span>
            {isSite ? null : (
              <span
                style={{
                  display: "flex",
                  fontWeight: 500,
                  fontSize: 22,
                  color: c.muted,
                  border: `2px solid ${c.line}`,
                  borderRadius: 999,
                  padding: "6px 20px",
                }}
              >
                {KIND_LABEL[kind] ?? "Notes"}
              </span>
            )}
          </div>

          {/* Middle: the title */}
          {isSite ? (
            <div style={{ display: "flex", flexDirection: "column", maxWidth: 600 }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontFamily: "Unbounded",
                  fontWeight: 900,
                  fontSize: 76,
                  lineHeight: 0.92,
                  backgroundImage: chrome,
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                <span>NITHISH</span>
                <span>KANNAN M</span>
              </div>
              <div style={{ display: "flex", marginTop: 28, fontSize: 28, color: c.dim }}>
                I build AI systems that remember, retrieve, and know when to stop, and the backend systems that run them.
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Unbounded",
                  fontWeight: 900,
                  fontSize: titleSize,
                  lineHeight: 1.06,
                  color: c.fg,
                }}
              >
                {title}
              </div>
              {subtitle ? (
                <div style={{ display: "flex", marginTop: 24, fontSize: 28, color: c.dim }}>
                  {subtitle}
                </div>
              ) : null}
            </div>
          )}

          {/* Bottom: the address, and the bento's three accents */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 500, fontSize: 24, color: c.link }}>
              {isSite ? "nithishkannanm.com" : `${site.name} · nithishkannanm.com`}
            </span>
            {isSite ? null : (
              <div style={{ display: "flex", gap: 8 }}>
                {[c.a1, c.a2, c.a3].map((fill) => (
                  <div key={fill} style={{ width: 28, height: 28, borderRadius: 9, background: fill }} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Unbounded", data: fonts.black, style: "normal", weight: 900 },
        { name: "Unbounded", data: fonts.bold, style: "normal", weight: 700 },
        { name: "Inter", data: fonts.regular, style: "normal", weight: 400 },
        { name: "Inter", data: fonts.medium, style: "normal", weight: 500 },
      ],
    },
  );
}
