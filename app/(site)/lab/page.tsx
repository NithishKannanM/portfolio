import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { PageHeader, Section } from "@/components/section";
import { instruments } from "@/lib/lab";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Interactive explainers for retrieval and memory-system internals — free to use, no signup. Built from the systems described in the writing.",
  alternates: { canonical: "/lab" },
  openGraph: {
    type: "website",
    title: `Lab — ${site.name}`,
    description:
      "Interactive explainers for retrieval and memory-system internals. Free to use, no signup.",
    url: `${site.url}/lab`,
    images: [{ url: "/api/og", width: 1200, height: 630, alt: `Lab — ${site.name}` }],
  },
};

export default function LabPage() {
  return (
    <>
      <PageHeader
        eyebrow="Lab"
        title="Instruments you can drag"
        lead="Mechanisms I had to understand properly to build the systems in Work — rebuilt as things you can poke at. Free, no signup, no email gate. If one of them saves you an afternoon, it did its job."
      />

      <Section>
        <ul className="flex flex-col gap-4">
          {instruments.map((instrument) => (
            <Reveal as="li" key={instrument.slug}>
              <Link
                href={`/lab/${instrument.slug}`}
                className="group grid gap-4 rounded-tile border border-line bg-panel p-6 transition-colors hover:border-signal sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:p-8"
              >
                <div className="min-w-0">
                  <h2 className="font-display text-xl leading-tight font-bold transition-colors group-hover:text-signal">
                    {instrument.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-dim">
                    {instrument.summary}
                  </p>
                  <p className="label mt-3">{instrument.answers}</p>
                </div>
                <span
                  className="inline-flex min-h-11 items-center self-start rounded-full bg-signal px-5 text-base font-medium text-ember-ink sm:self-center"
                  aria-hidden
                >
                  Open →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
