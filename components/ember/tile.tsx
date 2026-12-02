import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The bento tile and its variants. Every tile on the Ember homepage is one of
 * these; layout rules live here so the grid stays consistent.
 *
 * `wide` spans two columns, but only from `sm` (640px) up. Below that the grid
 * is a single column, and a span-2 child would create an implicit second
 * column and scroll the page sideways on phones.
 */

export type Tone = "a1" | "a2" | "a3";

const toneClass: Record<Tone, string> = {
  a1: "bg-ember-a1",
  a2: "bg-ember-a2",
  a3: "bg-ember-a3",
};

type TileProps = {
  children: ReactNode;
  className?: string;
  wide?: boolean;
  /** Accent fill. Text switches to ink, and so does the focus ring — see the
   *  `[data-tone]` rule in globals.css. */
  tone?: Tone;
  "aria-labelledby"?: string;
  "aria-label"?: string;
};

export function Tile({ children, className, wide, tone, ...aria }: TileProps) {
  return (
    <section
      {...aria}
      data-tone={tone}
      className={cn(
        "relative flex flex-col gap-1.5 rounded-tile border border-ember-line p-[26px]",
        "transition-[translate,border-color] duration-[250ms] hover:border-ember-a1",
        "motion-safe:hover:-translate-y-1 motion-reduce:transition-none",
        tone ? cn(toneClass[tone], "text-ember-ink") : "bg-ember-tile",
        wide && "sm:col-span-2",
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * A link sized for touch: at least 44px tall however small its text. Internal
 * routes go through next/link; files, mail, and other sites are plain anchors.
 * On an accent tile it takes the tile's ink colour instead of the link colour.
 */
export function TileLink({
  href,
  children,
  onAccent = false,
  className,
  "aria-label": ariaLabel,
}: {
  href: string;
  children: ReactNode;
  onAccent?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  const classes = cn(
    "inline-flex min-h-11 items-center self-start underline decoration-1 underline-offset-4 transition-colors",
    onAccent
      ? "text-current hover:decoration-2"
      : "text-ember-link hover:text-ember-fg",
    className,
  );

  const internal = href.startsWith("/") && !href.endsWith(".pdf");
  if (internal) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </a>
  );
}

/** "source ↗" with a name that says whose source it is. */
export function SourceLink({
  href,
  project,
  onAccent,
}: {
  href: string;
  project: string;
  onAccent?: boolean;
}) {
  return (
    <TileLink href={href} onAccent={onAccent} aria-label={`${project} source on GitHub`}>
      source <span aria-hidden>&nbsp;↗</span>
    </TileLink>
  );
}

/**
 * Accent tile: a coloured block carrying one headline figure (`stat`) or one
 * short line (`title`), with a caption and optional source link.
 */
export function AccentTile({
  tone,
  label,
  stat,
  title,
  children,
  source,
  project,
}: {
  tone: Tone;
  label: string;
  stat?: string;
  title?: string;
  children: ReactNode;
  source?: string;
  /** Names the project in the source link's accessible name. */
  project?: string;
}) {
  return (
    <Tile tone={tone}>
      <h2 className="text-[13px] font-medium">{label}</h2>
      {stat ? (
        <p className="font-display text-[56px] font-black leading-none tabular-nums">{stat}</p>
      ) : null}
      {title ? (
        <p className="font-display text-2xl font-bold leading-[1.1]">{title}</p>
      ) : null}
      <p className="text-sm leading-normal">{children}</p>
      {source ? <SourceLink href={source} project={project ?? label} onAccent /> : null}
    </Tile>
  );
}

/** Neutral tile: a muted label, an optional display line, and a caption. */
export function NeutralTile({
  label,
  title,
  children,
  wide,
}: {
  label: string;
  title?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Tile wide={wide}>
      <h2 className="text-[13px] font-medium text-ember-muted">{label}</h2>
      {title ? <p className="font-display text-[22px] font-bold">{title}</p> : null}
      <p className={cn("text-sm leading-normal", title && "text-ember-muted")}>{children}</p>
    </Tile>
  );
}
