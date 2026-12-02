import { Tile } from "@/components/ember/tile";
import { education, experience } from "@/lib/resume";

/**
 * Everything else on the résumé, one entry per line instead of a single
 * run-on sentence. Read from lib/resume.ts so it follows the About page.
 *
 * Mad Monkey AI is left out: the hero and the "Now playing" tile already
 * carry it.
 */
const items = [
  ...experience
    .filter((job) => !job.org.startsWith("Mad Monkey"))
    .map((job) => ({
      name: job.org.replace(", VIT Chennai", ""),
      detail: job.role,
      period: job.period,
    })),
  { name: "VIT Chennai", detail: "B.Tech, Computer Science", period: education.period },
];

export function AlsoTile() {
  return (
    <Tile wide aria-labelledby="also-title" className="gap-4">
      <h2 id="also-title" className="text-[13px] font-medium text-ember-muted">
        Also
      </h2>
      <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.name} className="border-l-2 border-ember-line pl-3">
            <p className="font-medium leading-snug">{item.name}</p>
            <p className="text-sm leading-normal text-ember-muted">{item.detail}</p>
            <p className="mt-0.5 text-[13px] text-ember-muted tabular-nums">{item.period}</p>
          </li>
        ))}
      </ul>
    </Tile>
  );
}
