import { ButtonLink } from "@/components/ember/buttons";
import { Tile } from "@/components/ember/tile";
import { site } from "@/lib/site";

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
      className="justify-between gap-6 overflow-hidden p-6 col-span-full sm:min-h-[400px] sm:p-8 xl:min-h-[520px]"
    >
      {/* ASCII portrait, from xl up: it needs the room to the right of the
          name, and below xl the name spans the tile, so the portrait would sit
          on top of it. Rendered offline by scripts/ascii-portrait.py in the
          Ember tones; the source photo is not in the repo. Decorative (the
          name is the h1), so it is hidden from assistive tech. A CSS background
          rather than an <img>: a hidden <img> still downloads, a background on
          an undisplayed element doesn't, so phones never fetch it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[3%] bottom-0 hidden aspect-[925/1079] h-[97%] bg-[url(/portrait-ascii.webp)] bg-contain bg-bottom bg-no-repeat xl:block"
      />

      {/* Spinning dashed badge. Purely decorative; parked under reduced motion.
          The large size waits for `lg`: on a tablet the full-width name runs
          into the top-right corner, and the large badge sat across "KANNAN M".
          From `xl` the portrait takes that corner instead. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[46px] -right-[46px] size-[120px] rounded-full border-[12px] border-dashed border-ember-a1 opacity-90 motion-safe:animate-ember-spin lg:-top-[60px] lg:-right-[60px] lg:size-[260px] lg:border-[22px] xl:hidden"
      />

      {/* Padded on phones so it clears the badge. */}
      <p className="pr-16 text-[13px] leading-normal text-ember-muted sm:pr-0">
        Chennai · SDE (Backend) Intern @ Mad Monkey AI
      </p>

      {/* Two lines at every width. "KANNAN M" measures 7.383em in Unbounded
          900, so the size tracks the tile's text width (100vw less ~114px of
          page and tile padding) divided by that, with 4% slack for the
          scrollbar gutter and rounding: 36px at 390, 63px at 600, 84px from
          about 760 up. The first version had no slack and tipped onto a
          third line. The metric-matched fallback is narrower, so the font
          swap can't add a line either, and nothing below moves. */}
      <h1
        id="hero-name"
        className="text-chrome font-display text-[clamp(26px,calc(13vw_-_15px),84px)] leading-[0.92] font-black uppercase"
      >
        <span className="block">Nithish</span> <span className="block">Kannan M</span>
      </h1>

      <div className="flex flex-col gap-6">
        <p className="max-w-[520px] text-xl leading-normal">
          I build AI systems that <span className="font-medium text-ember-a1">remember</span>,{" "}
          <span className="font-medium text-ember-a2">retrieve</span>, and{" "}
          <span className="font-medium text-ember-a3">know when to stop</span>, and the
          backend systems that run them.
        </p>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/work" variant="primary">
            See the work <span aria-hidden>→</span>
          </ButtonLink>
          <ButtonLink href={site.resume}>
            Download résumé <span aria-hidden>↓</span>
          </ButtonLink>
        </div>
      </div>
    </Tile>
  );
}
