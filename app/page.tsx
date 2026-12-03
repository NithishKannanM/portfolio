import type { Metadata, Viewport } from "next";

import { AlsoTile } from "@/components/ember/also-tile";
import { ContactTile } from "@/components/ember/contact-tile";
import { EmberNav } from "@/components/ember/ember-nav";
import { EngramExchange, RingZeroRun } from "@/components/ember/fragments";
import { Grain } from "@/components/ember/grain";
import { HeroTile } from "@/components/ember/hero-tile";
import { PlateauTile } from "@/components/ember/plateau-tile";
import { ReadingTile } from "@/components/ember/reading-tile";
import { SkillsTile } from "@/components/ember/skills-tile";
import { AccentTile, NeutralTile } from "@/components/ember/tile";
import { SiteFooter } from "@/components/footer";
import { getPosts } from "@/lib/content";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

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

const TITLE = `${site.name} · AI Systems & Backend Engineer`;
const DESCRIPTION =
  "Nithish Kannan M builds AI systems that remember, retrieve, and know when to stop, and the backend systems that run them. SDE (Backend) Intern at Mad Monkey AI, B.Tech CSE at VIT Chennai.";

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
    images: [{ url: "/api/og", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/api/og"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0c0a",
  colorScheme: "dark",
};

/** A post's title up to its first colon or full stop — "Reciprocal Rank
 *  Fusion in practice: what k actually controls" reads as "Reciprocal Rank
 *  Fusion in practice". Short enough for the tile, and still the post's own
 *  words rather than a hand-kept label that can drift. */
const shortTitle = (title: string) => title.split(/[:.](?:\s|$)/)[0];

export default function HomePage() {
  // The latest published posts. getPosts() drops drafts in production, so
  // this can never link to an unpublished page.
  const reading = getPosts()
    .slice(0, 3)
    .map((post) => ({
      href: `/blog/${post.slug}`,
      label: shortTitle(post.title),
      meta: `${formatDate(post.date)} · ${post.readingMinutes} min read`,
    }));

  return (
    <div
      data-theme="ember"
      className="relative flex-1 bg-ember-bg font-body leading-normal text-ember-fg"
    >
      <Grain />

      <div className="relative z-[1] mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-6">
        <EmberNav />

        <main
          id="main"
          data-bento
          className="grid grid-flow-row-dense grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-4"
        >
          <HeroTile />

          <AccentTile
            tone="a1"
            label="MMU · p50 latency"
            stat="−33%"
            source="https://github.com/NithishKannanM/MMU-hybrid-retrieval-RAG"
            project="MMU"
          >
            41.2 s, down from 61.8 s, with 3 chunks instead of 8. Recall fell 0.47 → 0.40.
          </AccentTile>

          <NeutralTile
            label="Now playing"
            title="Building the backend of a social app."
            href="/now"
            linkLabel="What I'm building"
            media={
              // The company's app icon, cropped from its brand image. Decorative:
              // the caption below names the company, so the alt is empty.
              // eslint-disable-next-line @next/next/no-img-element -- 5 KB, fixed size
              <img
                src="/madmonkey.webp"
                alt=""
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="size-24"
              />
            }
          >
            Database, APIs and AWS, as SDE (Backend) Intern at Mad Monkey AI since Oct 2026.
          </NeutralTile>

          <PlateauTile />

          <AccentTile
            tone="a2"
            wide
            label="Ring Zero · co-built"
            stat="60%"
            source="https://github.com/NithishKannanM/ring_zero"
            project="Ring Zero"
            fragment={<RingZeroRun />}
          >
            warm launches vs 50% for LRU, 1,000-event simulation at 200 MB.
          </AccentTile>

          <AccentTile
            tone="a3"
            wide
            label="Engram"
            title="Memory that keeps its history."
            source="https://github.com/NithishKannanM/engram"
            project="Engram"
            fragment={<EngramExchange />}
          >
            For LLM agents. SQLite/FAISS or Postgres/pgvector, plus document RAG.
          </AccentTile>

          <ReadingTile items={reading} />

          <AlsoTile />

          <SkillsTile />

          <ContactTile />
        </main>
      </div>
      <div className="relative z-[1]">
        <SiteFooter />
      </div>
    </div>
  );
}
