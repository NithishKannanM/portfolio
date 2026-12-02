import { Tile } from "@/components/ember/tile";

/**
 * The opening tile: the full width of the grid from `sm` up, a single plain
 * tile below it.
 *
 * The name is written in normal case with a real space between the two lines
 * and upper-cased in CSS. A `<br>` between "NITHISH" and "KANNAN M" would leave
 * the accessible name, copied text, and the title-bar reading as
 * "NITHISHKANNAN M".
 */
export function HeroTile() {
  return (
    <Tile
      aria-labelledby="hero-name"
      className="justify-between gap-6 overflow-hidden p-8 sm:col-span-full sm:min-h-[400px]"
    >
      {/* Spinning dashed badge. Purely decorative; parked under reduced motion. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[46px] -right-[46px] size-[120px] rounded-full border-[12px] border-dashed border-ember-a1 opacity-90 motion-safe:animate-ember-spin sm:-top-[60px] sm:-right-[60px] sm:size-[260px] sm:border-[22px]"
      />

      {/* Padded on phones so it clears the badge. */}
      <p className="pr-16 text-sm leading-normal text-ember-muted sm:pr-0">
        Chennai · Backend SDE Intern @ Mad Monkey AI
      </p>

      {/* Below `sm` the tile sizes to its content, so the name's line count
          sets the height of everything under it. Unbounded wraps "KANNAN M"
          onto a third line on phones; its metric-matched fallback is just
          narrow enough not to, so the swap used to push the page down ~40px
          (CLS 0.045 on a throttled 390px load). Reserving three lines —
          3 × the 0.92 line-height — makes the swap move nothing. From `sm` up
          the tile is wide enough that both fonts set the name on two lines, and its
          400px min-height absorbs any difference. */}
      <h1
        id="hero-name"
        className="text-chrome font-display text-[clamp(44px,8vw,84px)] leading-[0.92] font-black uppercase max-sm:min-h-[2.76em]"
      >
        <span className="block">Nithish</span> <span className="block">Kannan M</span>
      </h1>

      <p className="max-w-[520px] text-xl leading-normal">
        I build AI systems that <span className="font-medium text-ember-a1">remember</span>,{" "}
        <span className="font-medium text-ember-a2">retrieve</span>, and{" "}
        <span className="font-medium text-ember-a3">know when to stop</span>.
      </p>
    </Tile>
  );
}
