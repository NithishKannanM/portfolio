import Link from "next/link";

import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MetricReadout, StatusDot } from "@/components/metric";
import { Panel, PanelHeader } from "@/components/panel";

/**
 * Featured project tile: status and period, the title in Unbounded, the
 * summary and stack, and its readouts along the bottom.
 */
export function ProjectPanel({
  project,
  className,
  headingLevel = "h3",
}: {
  project: Project;
  className?: string;
  /** h2 where panels sit directly under the page h1 (/work); h3 where they
   *  sit under a section heading (home). Keeps the outline gap-free. */
  headingLevel?: "h2" | "h3";
}) {
  const metrics = project.metrics.slice(0, 3);
  const Heading = headingLevel;

  return (
    <Panel
      as="article"
      className={cn(
        "group relative flex flex-col transition-[translate,border-color] duration-[250ms] hover:border-signal motion-safe:hover:-translate-y-1",
        className,
      )}
    >
      <PanelHeader
        label={<StatusDot status={project.status} />}
        aside={project.period}
      />

      <div className="flex flex-1 flex-col px-6 pt-3 pb-6">
        <Heading className="font-display text-xl leading-tight font-bold text-balance">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-1.5 text-sm font-medium text-ember-link">{project.subtitle}</p>

        <p className="mt-4 flex-1 text-[15px] leading-relaxed text-dim">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-3 py-1 text-[13px] text-dim"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Stacked on phones — three columns inside a card is roughly 100px
          each at 390px, which clips long labels and string values. */}
      {metrics.length > 0 ? (
        <div
          className={cn(
            "grid grid-cols-1 gap-px border-t border-line bg-line sm:gap-px",
            metrics.length === 1 && "sm:grid-cols-1",
            metrics.length === 2 && "sm:grid-cols-2",
            metrics.length >= 3 && "sm:grid-cols-3",
          )}
        >
          {metrics.map((metric) => (
            <MetricReadout key={metric.label} metric={metric} className="bg-panel p-5" />
          ))}
        </div>
      ) : null}
    </Panel>
  );
}

/** Compact tile for the "also shipped" list on /work. */
export function ProjectRow({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <li className="group relative">
      <Link
        href={`/work/${project.slug}`}
        className="flex flex-col gap-2 rounded-3xl border border-line bg-panel px-6 py-5 transition-colors hover:border-signal sm:flex-row sm:items-center sm:gap-8"
      >
        <div className="min-w-0 flex-1">
          <Heading className="text-lg font-semibold tracking-tight transition-colors group-hover:text-signal">
            {project.title}
          </Heading>
          <p className="mt-1 text-[15px] text-dim">{project.subtitle}</p>
        </div>
        <div className="flex shrink-0 items-center gap-6">
          {project.period ? <span className="label">{project.period}</span> : null}
          <span
            className="text-lg text-muted transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:text-signal"
            aria-hidden
          >
            →
          </span>
        </div>
      </Link>
    </li>
  );
}
