import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The bento tile and its variants. Every tile on the Ember homepage is one of
 * these; layout rules live here so the grid stays consistent.
 *
 * `wide` spans two columns from 616px up — where the grid actually gains its
 * second column (2 × 270px + 16px gap + 48px of page padding, plus room for a
 * desktop scrollbar). Below that the grid is one column, and a span-2 child
 * would create an implicit second column and scroll phones sideways. It used
 * to wait for `sm` (640px), which left 616–639px with a second column and
 * every wide tile squeezed into half of it. Full-row tiles (hero, skills,
 * contact) use col-span-full, which is safe at any column count.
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
        wide && "min-[616px]:col-span-2",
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
  "aria-current": ariaCurrent,
}: {
  href: string;
  children: ReactNode;
  onAccent?: boolean;
  className?: string;
  "aria-label"?: string;
  "aria-current"?: "page";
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
      <Link href={href} className={classes} aria-label={ariaLabel} aria-current={ariaCurrent}>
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
 * short line (`title`), with a caption, an optional source link, and an
 * optional `fragment` — a piece of the project's real output, shown below.
 *
 * The label sits at the top and the rest at the bottom (justify-between), so
 * when a taller neighbour stretches the row the space opens in the middle,
 * where it reads as composition, rather than as a hole under the caption.
 */
export function AccentTile({
  tone,
  label,
  stat,
  title,
  children,
  source,
  project,
  fragment,
  wide,
}: {
  tone: Tone;
  label: string;
  stat?: string;
  title?: string;
  children: ReactNode;
  source?: string;
  /** Names the project in the source link's accessible name. */
  project?: string;
  fragment?: ReactNode;
  wide?: boolean;
}) {
  return (
    <Tile tone={tone} wide={wide} className="justify-between gap-6">
      <h2 className="text-[13px] font-medium">{label}</h2>
      <div className="flex flex-col gap-1.5">
        {stat ? (
          <p className="font-display text-[56px] font-black leading-none tabular-nums">{stat}</p>
        ) : null}
        {title ? (
          <p className="font-display text-2xl font-bold leading-[1.1]">{title}</p>
        ) : null}
        <p className="text-base leading-normal">{children}</p>
        {source ? <SourceLink href={source} project={project ?? label} onAccent /> : null}
      </div>
      {fragment}
    </Tile>
  );
}

/** Neutral tile: a muted label at the top; a display line and caption below.
 *  An optional `media` (a logo, say) sits between them, in the space
 *  justify-between would otherwise leave empty. */
export function NeutralTile({
  label,
  title,
  children,
  media,
  href,
  linkLabel,
  wide,
}: {
  label: string;
  title?: string;
  children: ReactNode;
  media?: ReactNode;
  /** Makes the whole tile a link. Keyboard and screen-reader users get the
   *  visible `linkLabel` link; pointer users can click anywhere, through an
   *  overlay link stretched over the tile.
   *
   *  The overlay is its own element, not the visible link's ::after: on the
   *  homepage every tile child gets a scroll-driven `translate` entrance
   *  (globals.css), and a transformed element becomes the containing block
   *  of absolutely positioned things inside it, so a stretched ::after
   *  stopped at the text block's edge. The overlay is a direct child marked
   *  aria-hidden, which that animation skips, and out of the tab order, so
   *  the tile still has exactly one link for assistive tech. */
  href?: string;
  linkLabel?: string;
  wide?: boolean;
}) {
  return (
    <Tile wide={wide} className={cn("justify-between gap-6", href && "cursor-pointer")}>
      <h2 className="text-[13px] font-medium text-ember-muted">{label}</h2>
      {media}
      <div className="flex flex-col gap-1.5">
        {title ? <p className="font-display text-2xl leading-tight font-bold">{title}</p> : null}
        <p className="text-base leading-normal">{children}</p>
        {href ? (
          <TileLink href={href}>
            {linkLabel ?? "Read more"} <span aria-hidden>&nbsp;→</span>
          </TileLink>
        ) : null}
      </div>
      {href ? (
        <Link href={href} aria-hidden="true" tabIndex={-1} className="absolute inset-0 z-10 rounded-tile" />
      ) : null}
    </Tile>
  );
}
