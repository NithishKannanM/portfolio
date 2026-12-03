import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/ember/buttons";
import { Panel } from "@/components/panel";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { PageHeader, Section, SectionHeading } from "@/components/section";
import { achievements, certifications, education, experience, skillGroups } from "@/lib/resume";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Computer science undergraduate at VIT Chennai building AI systems for memory, retrieval, and agent reliability.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="I work on the parts of AI systems that fail quietly"
      />

      <Section className="pt-12">
        {/* priority: first content on the page, so an LCP candidate. */}
        <Reveal priority className="max-w-2xl space-y-5 text-lg leading-relaxed text-dim">
          <p>
            I&rsquo;m a computer science undergraduate at VIT Chennai. Most of what I
            build sits below the model rather than around it: retrieval, memory,
            and the control logic that decides what a system does when it isn&rsquo;t
            confident.
          </p>
          <p>
            That focus wasn&rsquo;t deliberate at first. It came from noticing that the
            failures which actually hurt are rarely the loud ones. A model that
            crashes gets fixed. A retriever that returns plausible-but-wrong context,
            or an agent that loops politely for forty steps without learning anything,
            keeps running and keeps looking fine.
          </p>
          <p>
            So the work tends toward systems that know their own limits: retrieval
            that fuses signals instead of betting on one,{" "}
            <Link
              href="/work/engram"
              className="text-ember-link underline decoration-1 underline-offset-4 transition-colors hover:text-fg"
            >
              memory that preserves history instead of overwriting it
            </Link>
            , and breakers that trip when progress stops rather than when output stops.
          </p>
          <p>
            I care about resource constraints for the same reason. A model that
            assumes infinite memory is a model that hasn&rsquo;t met a phone.
          </p>
        </Reveal>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section className="py-12">
        <SectionHeading index="01" title="Education" />
        <Reveal>
          <Panel className="p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="text-lg font-semibold tracking-tight">{education.school}</h3>
              <span className="label">{education.period}</span>
            </div>
            <p className="mt-2 text-base text-dim">{education.degree}</p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <span className="font-display text-2xl font-bold text-signal tabular-nums">
                CGPA {education.cgpa}
              </span>
              <span className="text-sm text-muted">{education.note}</span>
            </div>
          </Panel>
        </Reveal>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section className="py-12">
        <SectionHeading index="02" title="Experience" />
        <RevealGroup as="ul" className="flex flex-col gap-4" gap={0.05}>
          {experience.map((job) => (
            <RevealItem
              as="li"
              key={`${job.org}-${job.role}`}
              className="grid gap-4 rounded-tile border border-line bg-panel p-6 sm:p-8 sm:grid-cols-[minmax(0,10rem)_1fr] sm:gap-8"
            >
              <p className="label">{job.period}</p>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                <p className="mt-0.5 text-[15px] font-medium text-ember-link">{job.org}</p>
                <ul className="mt-3 space-y-2">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-4 text-base leading-relaxed text-dim before:absolute before:top-[0.62em] before:left-0 before:size-1.5 before:rounded-full before:bg-signal"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section id="skills" className="py-12">
        <SectionHeading index="03" title="Technical skills" />
        <RevealGroup className="grid gap-4 sm:grid-cols-2" gap={0.05}>
          {skillGroups.map((group) => (
            // An odd last group spans both columns, so the grid never ends
            // on a half-width tile beside an empty gap.
            <RevealItem key={group.label} className="rounded-tile border border-line bg-panel p-6 sm:p-8 sm:odd:last:col-span-2">
              <p className="label mb-4">{group.label}</p>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-[13px] text-dim"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* --------------------------------------------------------------- */}
      <Section className="py-12">
        <SectionHeading index="04" title="Certifications & achievements" />
        <RevealGroup as="ul" className="flex flex-col gap-4" gap={0.04}>
          {[...certifications, ...achievements].map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              className="grid gap-2 rounded-tile border border-line bg-panel p-6 sm:p-8 sm:grid-cols-[minmax(0,16rem)_1fr] sm:gap-8"
            >
              <div>
                <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                {"issuer" in item ? (
                  <p className="mt-0.5 text-sm font-medium text-ember-link">{item.issuer}</p>
                ) : null}
              </div>
              <p className="text-base leading-relaxed text-dim">{item.detail}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12">
          <ButtonLink href={site.resume} variant="primary">
            Download résumé <span aria-hidden>↓</span>
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
