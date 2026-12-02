import { notFound } from "next/navigation";

/**
 * Routes every otherwise-unmatched URL into the (site) group, so its 404 is
 * ./not-found.tsx inside the instrument shell.
 *
 * Why not a root app/not-found.tsx: Next includes the root 404 boundary in
 * every route's module graph, so whatever fonts it imports are preloaded on
 * every page — including the Ember homepage, which then downloaded ~138 KB of
 * Geist it never paints. Keeping the 404 inside the group keeps Geist on the
 * pages that use it. (`global-not-found.js` would also do it, but is still
 * experimental in Next 16.)
 *
 * Static routes, route handlers (rss.xml, llms.txt, api/*), and files in
 * public/ all match before a catch-all, and a catch-all never matches "/".
 */
export default function Missing() {
  notFound();
}
