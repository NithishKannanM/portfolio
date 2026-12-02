import { Inter, Unbounded } from "next/font/google";

/**
 * Ember type. Self-hosted by next/font, so the browser never calls Google,
 * and each family gets a metric-matched fallback, so the swap doesn't shift
 * layout. Only the weights the design uses are fetched: display 700/900,
 * body 400/500.
 *
 * Imported only by the homepage, so the files are preloaded there and
 * nowhere else. The variables are consumed by `font-display` / `font-body`
 * (see the `@theme inline` block in app/globals.css).
 */
export const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["700", "900"],
  display: "swap",
  variable: "--font-unbounded",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-inter",
});
