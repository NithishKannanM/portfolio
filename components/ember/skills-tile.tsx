import { Tile } from "@/components/ember/tile";
import { skillGroups } from "@/lib/resume";

/**
 * Skills, grouped as the résumé groups them. Reads lib/resume.ts — the same
 * data as the About page — so the two can't drift apart. Full width from `sm`
 * up; the groups flow into as many columns as fit.
 */
export function SkillsTile() {
  return (
    <Tile aria-labelledby="skills-title" className="gap-5 sm:col-span-full">
      <h2 id="skills-title" className="font-display text-[26px] leading-tight font-bold">
        Skills
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-x-6 gap-y-6">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-[13px] font-medium text-ember-muted">{group.label}</h3>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-ember-line px-3 py-1 text-[13px] leading-normal"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Tile>
  );
}
