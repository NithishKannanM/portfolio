import Link from "next/link";

import { instruments } from "@/lib/lab";

/**
 * Exit path from an instrument.
 *
 * Lab pages are the ones strangers actually land on — from a link, or a search
 * for the mechanism they explain. Someone who finishes one and wants more
 * previously hit a dead end, which is where a visit ends regardless of how
 * good the page was. Reads from `lib/lab.ts`, so a new instrument appears at
 * the foot of every existing one automatically.
 */
export function MoreInstruments({ current }: { current: string }) {
  const rest = instruments.filter((instrument) => instrument.slug !== current);
  if (rest.length === 0) return null;

  return (
    <section aria-labelledby="more-instruments">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-14">
        <div className="mb-6 flex items-end justify-between gap-6">
          <h2 id="more-instruments" className="font-display text-2xl leading-tight font-bold">
            {rest.length === 1 ? "Another instrument" : "Other instruments"}
          </h2>
          <Link
            href="/lab"
            className="inline-flex min-h-11 shrink-0 items-center text-ember-link underline decoration-1 underline-offset-4 transition-colors hover:text-fg"
          >
            All of them <span aria-hidden>&nbsp;→</span>
          </Link>
        </div>

        <ul className="flex flex-col gap-4">
          {rest.map((instrument) => (
            <li key={instrument.slug}>
              <Link
                href={`/lab/${instrument.slug}`}
                className="group grid gap-3 rounded-tile border border-line bg-panel p-6 transition-colors hover:border-signal sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:p-8"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-lg leading-tight font-bold transition-colors group-hover:text-signal">
                    {instrument.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-dim">
                    {instrument.summary}
                  </p>
                  <p className="label mt-3">{instrument.answers}</p>
                </div>
                <span
                  className="inline-flex min-h-11 items-center self-start rounded-full bg-signal px-5 text-base font-medium text-ember-ink sm:self-center"
                  aria-hidden
                >
                  Open →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
