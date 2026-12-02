import type { Metadata } from "next";

import { ButtonLink } from "@/components/ember/buttons";
import { Mdx } from "@/components/mdx";
import { getNow } from "@/lib/content";
import { site } from "@/lib/site";
import { formatDate, isoDate } from "@/lib/utils";

/**
 * /now: the article behind the homepage's "Now playing" tile.
 *
 * The words live in content/now.mdx, so keeping this current is an edit to
 * one file: change the text, bump `updated`. Laid out like a blog post (same
 * header panel, same prose column) because that's what it is: a short piece
 * of writing that gets revised, rather than a page of tiles.
 */

export function generateMetadata(): Metadata {
  const now = getNow();
  const ogImage = `/api/og?title=${encodeURIComponent(now.title)}&subtitle=${encodeURIComponent(
    `${now.role} · ${now.org}`,
  )}`;
  return {
    title: now.title,
    description: now.description,
    alternates: { canonical: "/now" },
    openGraph: {
      type: "article",
      title: now.title,
      description: now.description,
      url: `${site.url}/now`,
      modifiedTime: isoDate(now.updated),
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", images: [ogImage] },
  };
}

export default function NowPage() {
  const now = getNow();

  return (
    <article>
      <header className="mx-auto w-full max-w-[1200px] px-6 pt-2">
        <div className="rounded-tile border border-line bg-panel p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="label">Now playing</span>
            <time dateTime={isoDate(now.updated)} className="label">
              Updated {formatDate(now.updated)}
            </time>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-[clamp(1.75rem,4.2vw,3rem)] leading-[1.1] font-bold">
            {now.title}
          </h1>

          <div className="mt-6 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- 5 KB, fixed size */}
            <img
              src="/madmonkey.webp"
              alt=""
              width={56}
              height={56}
              className="size-14 shrink-0"
            />
            <div>
              <p className="text-base font-semibold">{now.role}</p>
              <p className="text-[15px] text-ember-link">
                {now.org} · {now.period}
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{now.description}</p>

          {now.stack.length > 0 ? (
            <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-1.5">
              {now.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line px-3 py-1 text-[13px] text-dim"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1200px] px-6 py-14">
        <Mdx source={now.body} />

        <div className="mt-12 flex flex-wrap gap-2">
          <ButtonLink href="/about">
            Full experience <span aria-hidden>→</span>
          </ButtonLink>
          <ButtonLink href={site.resume} variant="primary">
            Download résumé <span aria-hidden>↓</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
