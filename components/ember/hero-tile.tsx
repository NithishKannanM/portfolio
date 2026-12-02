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
      className="isolate justify-between gap-6 overflow-hidden p-6 col-span-full sm:min-h-[400px] sm:p-8 xl:min-h-[520px]"
    >
      {/* ASCII portrait, rendered offline by scripts/ascii-portrait.py in the
          Ember tones; the source photo is not in the repo.

          From xl it stands whole to the right of the name. Below xl there is
          no room beside the name, so it is pushed half out of the tile's
          right edge (overflow-hidden crops it) and shows the left half of the
          face. There it sits behind the text: -z-10 inside the tile's
          isolated stacking context puts it above the tile's fill and under
          everything else, and it is dimmed until lg, where the name and the
          intro stop reaching that corner.

          Decorative (the name is the h1), so it is hidden from assistive
          tech, and a CSS background rather than an <img>. */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 -z-10 aspect-[925/1079] h-[88%] translate-x-1/2 bg-[url(/portrait-ascii.webp)] bg-contain bg-bottom bg-no-repeat opacity-55 sm:h-[95%] lg:opacity-100 xl:right-[3%] xl:h-[97%] xl:translate-x-0"
      />

      <p className="text-[13px] leading-normal text-ember-muted">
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
