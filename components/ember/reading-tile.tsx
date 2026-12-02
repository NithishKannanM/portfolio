import { Tile, TileLink } from "@/components/ember/tile";

export type ReadingItem = { href: string; label: string };

/** "Read the thinking" — a short list of posts, wrapping into columns. */
export function ReadingTile({ items }: { items: ReadingItem[] }) {
  return (
    <Tile
      wide
      aria-labelledby="reading-title"
      className="flex-row flex-wrap items-center gap-x-7 gap-y-4"
    >
      <h2 id="reading-title" className="basis-full font-display text-[26px] font-bold leading-tight">
        Read the thinking
      </h2>
      {items.map((item) => (
        <TileLink key={item.href} href={item.href} className="flex-[1_1_260px]">
          {item.label}
          <span aria-hidden>&nbsp;↗</span>
        </TileLink>
      ))}
    </Tile>
  );
}
