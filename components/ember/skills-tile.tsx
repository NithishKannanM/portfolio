import { Tile, TileLink } from "@/components/ember/tile";
import { topSkills } from "@/lib/resume";

/**
 * Skills, on one line: a short pick from the résumé's groups (topSkills in
 * lib/resume.ts), with the full list a link away on About. Full width; one
 * row from `sm` up, stacked on phones, and the chips wrap where they must.
 */
export function SkillsTile() {
  return (
    <Tile
      aria-labelledby="skills-title"
      className="col-span-full gap-3 sm:flex-row sm:items-center sm:gap-x-6"
    >
      <h2 id="skills-title" className="font-display text-2xl leading-tight font-bold">
        Skills
      </h2>
      <ul className="flex flex-1 flex-wrap gap-1.5">
        {topSkills.map((item) => (
          <li
            key={item}
            className="rounded-full border border-ember-line px-3 py-1 text-[13px] leading-normal"
          >
            {item}
          </li>
        ))}
      </ul>
      <TileLink href="/about#skills" aria-label="All skills, on the About page">
        All skills <span aria-hidden>&nbsp;→</span>
      </TileLink>
    </Tile>
  );
}
