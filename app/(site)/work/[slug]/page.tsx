import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ember/buttons";
import { TileLink } from "@/components/ember/tile";
import { Mdx } from "@/components/mdx";
import { MetricStrip, StatusDot } from "@/components/metric";
import { getProject, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} — ${project.subtitle}`;
  const ogImage = `/api/og?title=${encodeURIComponent(project.title)}&subtitle=${encodeURIComponent(
    project.subtitle,
  )}&kind=work`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      title,
      description: project.summary,
      url: `${site.url}/work/${slug}`,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", images: [ogImage] },
  };
}

const linkLabels: Record<string, string> = {
  github: "GitHub",
  pypi: "PyPI",
  paper: "Paper",
  demo: "Demo",
};

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const links = Object.entries(project.links).filter(([, href]) => Boolean(href)) as [
    string,
    string,
  ][];

  return (
    <article>
      <header className="mx-auto w-full max-w-[1200px] px-6 pt-2">
        <div className="rounded-tile border border-line bg-panel p-6 sm:p-10">
          <TileLink href="/work">
            <span aria-hidden>←&nbsp;</span>All work
          </TileLink>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <StatusDot status={project.status} />
            {project.period ? <span className="label">{project.period}</span> : null}
            {project.org ? <span className="label">{project.org}</span> : null}
          </div>

          <h1 className="mt-4 font-display text-[clamp(2rem,5.5vw,3.5rem)] leading-[1.03] font-bold">
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-ember-link">{project.subtitle}</p>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-dim">{project.summary}</p>

          {links.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-2">
              {links.map(([key, href]) => (
                <ButtonLink key={key} href={href}>
                  {linkLabels[key] ?? key} <span aria-hidden>↗</span>
                </ButtonLink>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      {project.metrics.length > 0 ? (
        <div className="mx-auto w-full max-w-[1200px] px-6 pt-4">
          <MetricStrip metrics={project.metrics} />
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1200px] px-6 py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_14rem]">
          <Mdx source={project.body} />

          <aside className="lg:order-last">
            <div className="sticky top-8">
              <p className="label mb-4">Stack</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3 py-1 text-[13px] text-dim"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
