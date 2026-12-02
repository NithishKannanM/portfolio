import Link from "next/link";

import { TileLink } from "@/components/ember/tile";
import { site } from "@/lib/site";

const links = [
  { label: "GitHub", href: site.socials.github },
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "Email", href: `mailto:${site.email}` },
  { label: "RSS", href: "/rss.xml" },
];

/** The site footer, on every page: the monogram, the elsewhere links, and the
 *  line of small print. The section links live in the nav, not here. */
export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1200px] px-6 pt-10 pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="font-display font-bold">
          NKM<span className="sr-only">, {site.name}, home</span>
        </Link>
        <ul className="flex flex-wrap gap-x-6">
          {links.map((link) => (
            <li key={link.label}>
              <TileLink href={link.href}>{link.label}</TileLink>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-[13px] text-ember-muted">
        © {new Date().getFullYear()} {site.name} · {site.location}
      </p>
    </footer>
  );
}
