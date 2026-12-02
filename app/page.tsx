import type { Metadata, Viewport } from "next";

import { ContactTile } from "@/components/ember/contact-tile";
import { EmberNav } from "@/components/ember/ember-nav";
import { inter, unbounded } from "@/components/ember/fonts";
import { Grain } from "@/components/ember/grain";
import { HeroTile } from "@/components/ember/hero-tile";
import { PlateauTile } from "@/components/ember/plateau-tile";
import { ReadingTile } from "@/components/ember/reading-tile";
import { SkillsTile } from "@/components/ember/skills-tile";
import { AccentTile, NeutralTile } from "@/components/ember/tile";
import { getPost } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Homepage — the "O · Ember" bento.
 *
 * Every figure, name, and claim below is checked against the source repos and
 * the résumé. Don't round, re-word, or add to them without checking there
 * first: the handoff lists them as facts that must stay exactly as written.
 *
 * The rest of the site keeps the instrument-panel design through
 * app/(site)/layout.tsx; this page sits outside that group and brings its own
 * nav, fonts, and tokens (the `ember-` block in app/globals.css).
 */

const TITLE = `${site.name} — AI Systems & Backend Engineer`;
const DESCRIPTION =
  "Nithish Kannan M builds AI systems that remember, retrieve, and know when to stop. Backend SDE Intern at Mad Monkey AI, B.Tech CSE at VIT Chennai.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#0f0c0a",
  colorScheme: "dark",
};

/** Short labels for the reading tile. Each slug is checked against the content
 *  directory at build time, so renaming or unpublishing a post fails the build
 *  here instead of shipping a dead link on the front page. */
const READING = [
  { slug: "reciprocal-rank-fusion-in-practice", label: "Reciprocal Rank Fusion in practice" },
  { slug: "detecting-semantic-stagnation", label: "Your agent isn't repeating itself" },
];

export default function HomePage() {
  const reading = READING.map(({ slug, label }) => {
    if (!getPost(slug)) {
      throw new Error(`Homepage reading list links to a missing or draft post: ${slug}`);
    }
    return { href: `/blog/${slug}`, label };
  });

  return (
    <div
      data-theme="ember"
      className={cn(
        unbounded.variable,
        inter.variable,
        "relative flex-1 bg-ember-bg font-body leading-normal text-ember-fg",
      )}
    >
      <Grain />

      <div className="relative z-[1] mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-6 pb-16">
        <EmberNav />

        <main
          id="main"
          className="grid grid-flow-row-dense grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-4"
        >
          <HeroTile />

          <AccentTile tone="a1" label="MMU · p50 latency" stat="41.2s">
            from 61.8 s with 3 chunks instead of 8. Recall fell 0.47 → 0.40.
          </AccentTile>

          <NeutralTile label="Now playing" title="FastAPI · PostgreSQL · Docker · AWS">
            The full backend at Mad Monkey AI — APIs, database, and AWS — since Oct
            2026.
          </NeutralTile>

          <PlateauTile />

          <AccentTile
            tone="a2"
            label="Ring Zero · co-built"
            stat="60%"
            source="https://github.com/NithishKannanM/ring_zero"
            project="Ring Zero"
          >
            warm launches vs 50% for LRU, 1,000-event simulation at 200 MB.
          </AccentTile>

          <AccentTile
            tone="a3"
            label="Engram"
            title="Memory that keeps its history."
            source="https://github.com/NithishKannanM/engram"
            project="Engram"
          >
            For LLM agents. SQLite/FAISS or Postgres/pgvector, plus document RAG.
          </AccentTile>

          <ReadingTile items={reading} />

          <SkillsTile />

          <NeutralTile label="Also" wide>
            Viha Online freelance · AWS Cloud Club · AI Club · B.Tech CSE, VIT Chennai 2024 –
            2028
          </NeutralTile>

          <ContactTile />
        </main>
      </div>
    </div>
  );
}
