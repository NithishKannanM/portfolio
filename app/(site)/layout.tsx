import { SiteShell } from "@/components/site-shell";

/**
 * Chrome for every page except the homepage: /work, /blog, /lab, /about,
 * /contact, and the 404. The homepage (app/page.tsx) composes the same nav,
 * grain, and footer around its bento, so it sits outside this group. A route
 * group adds no URL segment.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
