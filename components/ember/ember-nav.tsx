"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { TileLink } from "@/components/ember/tile";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The site's sections, plus the résumé. */
const links = [...site.nav, { label: "Résumé", href: site.resume }];

/**
 * The site nav, on every page.
 *
 * From `sm` up: the logo and all six links on one row. On phones the links
 * fold into a native <details> menu, so the nav stays one row and the first
 * screen's content isn't pushed down — no script, and it still opens with
 * JavaScript off. No underlines: the current section is marked with
 * aria-current, the brighter text colour and an accent dot beneath it.
 */
export function EmberNav() {
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    href.startsWith("/") && !href.endsWith(".pdf") && pathname.startsWith(href);

  return (
    <nav aria-label="Main" className="flex items-center gap-x-6 py-3.5">
      {/* No ®: the monogram isn't a registered mark, and marking an
          unregistered one as registered is an offence in India (Trade Marks
          Act, s. 107). */}
      <Link
        href="/"
        className="mr-auto inline-flex min-h-11 items-center font-display font-bold"
      >
        NKM<span className="sr-only">, {site.name}, home</span>
      </Link>

      <ul className="hidden flex-wrap gap-x-6 sm:flex">
        {links.map((link) => (
          <li key={link.href}>
            <TileLink
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className={cn(
                "no-underline",
                isCurrent(link.href) &&
                  "relative text-ember-fg after:absolute after:bottom-1.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-ember-a1",
              )}
            >
              {link.label}
            </TileLink>
          </li>
        ))}
      </ul>

      <details className="group relative sm:hidden">
        {/* Styled like the nav's links, so its text reaches the same right
            margin the links do from `sm` up. */}
        <summary className="flex min-h-11 cursor-pointer list-none items-center text-ember-link transition-colors hover:text-ember-fg group-open:text-ember-fg [&::-webkit-details-marker]:hidden">
          Menu
        </summary>
        <ul className="absolute top-full right-0 z-20 mt-2 flex w-52 flex-col rounded-3xl border border-ember-line bg-ember-tile p-2">
          {links.map((link) => (
            <li key={link.href}>
              <TileLink
                href={link.href}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={cn(
                  "w-full self-stretch rounded-2xl px-4 no-underline hover:bg-ember-bg",
                  isCurrent(link.href) && "bg-ember-bg text-ember-fg",
                )}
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
