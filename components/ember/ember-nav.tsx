import { TileLink } from "@/components/ember/tile";
import { site } from "@/lib/site";

const links = [
  { label: "Writing", href: "/blog" },
  { label: "Lab", href: "/lab" },
  { label: "Résumé", href: site.resume },
];

/** The homepage's own nav. Inner pages keep components/nav.tsx. */
export function EmberNav() {
  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
    >
      <span className="font-display font-bold">NKM®</span>
      <ul className="flex flex-wrap gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <TileLink href={link.href}>{link.label}</TileLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
