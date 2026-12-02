import { TileLink } from "@/components/ember/tile";
import { site } from "@/lib/site";

/** The same sections as the inner pages' nav, so nothing is a dead end from
 *  the front page, plus the résumé. */
const links = [...site.nav, { label: "Résumé", href: site.resume }];

/** The homepage's own nav. Inner pages keep components/nav.tsx. */
export function EmberNav() {
  return (
    // One wrapping row: the logo's mr-auto pushes the links right on wide
    // screens, and on phones the links flow after the logo instead of
    // starting a block of their own — two rows at 390px rather than three.
    <nav
      aria-label="Main"
      className="flex flex-wrap items-center gap-x-5 py-3.5 sm:gap-x-6"
    >
      {/* No ®: the monogram isn't a registered mark, and marking an
          unregistered one as registered is an offence in India (Trade Marks
          Act, s. 107). */}
      <span className="mr-auto font-display font-bold">NKM</span>
      {links.map((link) => (
        <TileLink key={link.href} href={link.href}>
          {link.label}
        </TileLink>
      ))}
    </nav>
  );
}
