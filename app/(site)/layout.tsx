import { InstrumentShell } from "@/components/instrument-shell";

/**
 * Chrome for every page except the homepage: /work, /blog, /lab, /about,
 * /contact. The homepage (app/page.tsx) is the Ember bento and carries its own
 * nav and fonts, so it sits outside this group. A route group adds no URL
 * segment.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <InstrumentShell>{children}</InstrumentShell>;
}
