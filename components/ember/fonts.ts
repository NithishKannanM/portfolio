import { Inter, Unbounded } from "next/font/google";

/**
 * Ember type. Self-hosted by next/font, so the browser never calls Google,
 * and each family gets a metric-matched fallback, so the swap doesn't shift
 * layout. Only the weights the design uses are fetched: display 700/900,
 * body 400/500.
 *
 * Loaded once, in the root layout, which puts both variables on <html>. They
 * back --font-sans and the `font-display` / `font-body` utilities (see the
 * token blocks in app/globals.css).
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
