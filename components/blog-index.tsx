"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";

import { EvidenceBadge } from "@/components/evidence";
import type { PostMeta } from "@/lib/content";
import { ease } from "@/lib/motion";
import { cn, formatDate, isoDate } from "@/lib/utils";

/** Body is stripped before this crosses the server boundary. */
export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
  evidence: PostMeta["evidence"];
};

type Tag = { tag: string; count: number };

const TAG_CHANGE = "blogtagchange";

/**
 * The URL is the external store for the active tag.
 *
 * Deliberately not `useSearchParams`, which would push the whole /blog route
 * into dynamic rendering — or, behind a Suspense boundary, emit the post list
 * into the HTML twice. The server snapshot is null, so the prerendered page
 * lists every post and React reconciles to the filtered view on hydration:
 * no mismatch, and the back button works for free.
 */
function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(TAG_CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(TAG_CHANGE, onChange);
  };
}

const getTagFromUrl = () => new URLSearchParams(window.location.search).get("tag");
const getServerTag = () => null;

/**
 * All posts are present in the server-rendered HTML — filtering is a client
 * view concern, so crawlers and no-JS visitors still see every post.
 */
export function BlogIndex({ posts, tags }: { posts: PostSummary[]; tags: Tag[] }) {
  const reduce = useReducedMotion();
  const urlTag = useSyncExternalStore(subscribeToUrl, getTagFromUrl, getServerTag);

  // Ignore a ?tag= that doesn't exist rather than showing an empty list.
  const active = urlTag && tags.some((t) => t.tag === urlTag) ? urlTag : null;

  // `replaceState` rather than push so a run of chip clicks doesn't fill the
  // history stack, and rather than router.replace so changing a client-side
  // filter never refetches an RSC payload.
  function onSelect(tag: string | null) {
    const url = tag ? `?tag=${encodeURIComponent(tag)}` : window.location.pathname;
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(TAG_CHANGE));
  }

  const visible = useMemo(
    () => (active ? posts.filter((p) => p.tags.includes(active)) : posts),
    [posts, active],
  );

  return (
    <>
      {tags.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 pb-8">
          <FilterChip active={active === null} onClick={() => onSelect(null)}>
            All <span className="opacity-60">{posts.length}</span>
          </FilterChip>
          {tags.map(({ tag, count }) => (
            <FilterChip
              key={tag}
              active={active === tag}
              onClick={() => onSelect(active === tag ? null : tag)}
            >
              {tag} <span className="opacity-60">{count}</span>
            </FilterChip>
          ))}
        </div>
      ) : null}

      <ul aria-live="polite" className="flex flex-col gap-4">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((post) => (
            <m.li
              key={post.slug}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.22, ease }}
              className="group relative"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block rounded-tile border border-line bg-panel p-6 transition-colors hover:border-signal sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <time dateTime={isoDate(post.date)} className="label">
                    {formatDate(post.date)}
                  </time>
                  <span className="label" aria-hidden>
                    ·
                  </span>
                  <span className="label">{post.readingMinutes} min</span>
                  {post.draft ? (
                    <span className="rounded-full bg-signal px-2.5 py-0.5 text-[13px] font-medium text-ember-ink">
                      Draft
                    </span>
                  ) : null}
                  {/* The pill alone on an index row; the post page states
                      what it means in full. */}
                  <EvidenceBadge evidence={post.evidence} />
                </div>

                <h2 className="mt-3 font-display text-xl leading-tight font-bold transition-colors group-hover:text-signal sm:text-2xl">
                  {post.title}
                </h2>

                <p className="mt-3 max-w-2xl text-base leading-relaxed text-dim">
                  {post.description}
                </p>

                {post.tags.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 text-[13px] text-dim"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Link>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-base text-muted">
          No posts tagged “{active}”.
        </p>
      ) : null}
    </>
  );
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-11 cursor-pointer rounded-full border px-4 text-[15px] transition-colors",
        active
          ? "border-fg bg-fg text-void"
          : "border-line text-dim hover:border-signal hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}
