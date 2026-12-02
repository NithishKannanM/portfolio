import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Standard page section: the 1200px frame shared with the homepage. */
export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-[1200px] px-6 py-14", className)}>
      {children}
    </section>
  );
}

/**
 * Section heading: an Unbounded h2 with an optional aside (usually a link).
 * `index` is accepted for compatibility and no longer drawn — Ember orders
 * sections by position, not by 01/02/03 channel numbers.
 */
export function SectionHeading({
  title,
  aside,
  className,
}: {
  index?: string;
  title: string;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex items-end justify-between gap-6", className)}>
      <h2 className="font-display text-2xl leading-tight font-bold">{title}</h2>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}

/**
 * Title block for interior pages (/work, /blog, /lab, /about, /contact): a
 * full-width tile like the homepage hero, with the page title in Unbounded
 * and the lead under it. `eyebrow` is accepted and not drawn — the nav
 * already marks which section this is.
 */
export function PageHeader({
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="mx-auto w-full max-w-[1200px] px-6 pt-2">
      <div className="rounded-tile border border-line bg-panel p-6 sm:p-10">
        <h1 className="max-w-4xl font-display text-[clamp(1.875rem,4.6vw,3.5rem)] leading-[1.05] font-bold">
          {title}
        </h1>
        {lead ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-dim">{lead}</p>
        ) : null}
      </div>
    </header>
  );
}
