import Link from "next/link";

import { EvidenceBadge } from "@/components/evidence";
import type { Post } from "@/lib/content";
import { formatDate, isoDate } from "@/lib/utils";

export function PostRow({ post }: { post: Post }) {
  return (
    <li className="group relative">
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
          {/* No `detail` here — on an index row the qualifying phrase costs
              more width than it earns, and the post page states it in full. */}
          <EvidenceBadge evidence={post.evidence} />
        </div>

        <h3 className="mt-3 font-display text-xl leading-tight font-bold transition-colors group-hover:text-signal">
          {post.title}
        </h3>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-dim">{post.description}</p>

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
    </li>
  );
}
