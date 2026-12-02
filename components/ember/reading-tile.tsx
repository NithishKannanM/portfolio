import { Tile, TileLink } from "@/components/ember/tile";

export type ReadingItem = { href: string; label: string; meta: string };

/** "Read the thinking": the latest posts, each with its date and length. */
export function ReadingTile({ items }: { items: ReadingItem[] }) {
  return (
    <Tile wide aria-labelledby="reading-title" className="gap-4">
      <h2 id="reading-title" className="font-display text-2xl leading-tight font-bold">
        Read the thinking
      </h2>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.href}>
            <TileLink href={item.href}>
              {/* One span, so a wrapped title keeps its arrow on its last line
                  instead of the arrow becoming a separate flex item. */}
              <span>
                {item.label}
                <span aria-hidden>&nbsp;↗</span>
              </span>
            </TileLink>
            <p className="text-[13px] text-ember-muted">{item.meta}</p>
          </li>
        ))}
      </ul>
    </Tile>
  );
}
