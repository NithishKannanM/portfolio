import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { PageHeader, Section } from "@/components/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} — internships, research collaboration, and conversations about memory and retrieval systems.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "github.com/NithishKannanM", href: site.socials.github },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nithish-kannan-m",
    href: site.socials.linkedin,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lead="Open to internships, research collaboration, and conversations about memory and retrieval systems. I read everything that arrives here."
      />

      <Section>
        <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="rounded-tile border border-line bg-panel p-6 sm:p-8">
            <h2 className="font-display text-2xl leading-tight font-bold">Direct</h2>
            <ul className="mt-6 flex flex-col gap-5">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <p className="label mb-1">{channel.label}</p>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex min-h-11 items-center text-base break-all text-ember-link underline decoration-1 underline-offset-4 transition-colors hover:text-fg"
                  >
                    {channel.value}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm leading-relaxed text-muted">
              Based in {site.location}. IST (UTC+5:30).
            </p>
          </Reveal>

          <Reveal delay={0.06} className="rounded-tile border border-line bg-panel p-6 sm:p-8">
            <h2 className="mb-6 font-display text-2xl leading-tight font-bold">Send a message</h2>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
