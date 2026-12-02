import { Tile, TileLink } from "@/components/ember/tile";
import { site } from "@/lib/site";

/** Closing tile: page-coloured, outlined in the primary accent. */
export function ContactTile() {
  return (
    <Tile wide aria-labelledby="contact-title" className="gap-2 border-ember-a1 bg-ember-bg">
      <h2
        id="contact-title"
        className="text-chrome self-start font-display text-[34px] leading-none font-black uppercase"
      >
        Say hi
      </h2>
      <TileLink href={`mailto:${site.email}`}>{site.email}</TileLink>
      <div className="flex gap-[18px]">
        <TileLink href={site.socials.github}>GitHub</TileLink>
        <TileLink href={site.socials.linkedin}>LinkedIn</TileLink>
      </div>
    </Tile>
  );
}
