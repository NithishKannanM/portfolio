import { TileLink } from "@/components/ember/tile";
import { site } from "@/lib/site";

/** The same sections as the inner pages' nav, so nothing is a dead end from
 *  the front page, plus the résumé. */
const links = [...site.nav, { label: "Résumé", href: site.resume }];

/**
 * The homepage's own nav. Inner pages keep components/nav.tsx.
 *
 * From `sm` up: the logo and all six links on one row. On phones the six
 * links wrapped onto a second row and pushed the hero's buttons below the
 * first screen, so there they fold into a native <details> menu — one row,
 * no script, and it still opens with JavaScript off.
 */
export function EmberNav() {
  return (
    <nav aria-label="Main" className="flex items-center gap-x-6 py-3.5">
      {/* No ®: the monogram isn't a registered mark, and marking an
          unregistered one as registered is an offence in India (Trade Marks
          Act, s. 107). */}
      <span className="mr-auto font-display font-bold">NKM</span>

      <ul className="hidden flex-wrap gap-x-6 sm:flex">
        {links.map((link) => (
          <li key={link.href}>
            <TileLink href={link.href}>{link.label}</TileLink>
          </li>
        ))}
      </ul>

      <details className="group relative sm:hidden">
        {/* Styled like the nav's links, so its text reaches the same right
            margin the links do from `sm` up. */}
        <summary className="flex min-h-11 cursor-pointer list-none items-center text-ember-link underline decoration-1 underline-offset-4 transition-colors hover:text-ember-fg group-open:text-ember-fg [&::-webkit-details-marker]:hidden">
          Menu
        </summary>
        <ul className="absolute top-full right-0 z-20 mt-2 flex w-52 flex-col rounded-3xl border border-ember-line bg-ember-tile p-2">
          {links.map((link) => (
            <li key={link.href}>
              <TileLink
                href={link.href}
                className="w-full self-stretch rounded-2xl px-4 no-underline hover:bg-ember-bg"
              >
                {link.label}
              </TileLink>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
