import { ButtonLink } from "@/components/ember/buttons";
import { site } from "@/lib/site";

/**
 * The 404 for every unmatched URL (via the catch-all in ./[...missing]) and
 * for unknown /blog and /work slugs, which call notFound() themselves. It lives
 * inside the (site) group so it renders in the site shell from
 * ./layout.tsx.
 */
export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-2">
      <div className="rounded-tile border border-line bg-panel p-6 sm:p-10">
        <p className="text-chrome font-display text-[clamp(5rem,16vw,10rem)] leading-none font-black">
          404
        </p>
        <h1 className="mt-4 font-display text-[clamp(1.5rem,3.6vw,2.25rem)] leading-tight font-bold">
          No route to that page
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-dim">
          The address resolved but nothing is served here. It may have moved, or it may
          never have existed.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <ButtonLink href="/" variant="primary">
            Home
          </ButtonLink>
          {site.nav.map((item) => (
            <ButtonLink key={item.href} href={item.href}>
              {item.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </div>
  );
}
