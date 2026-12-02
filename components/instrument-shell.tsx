import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";

import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { cn } from "@/lib/utils";

/**
 * Chrome for every instrument-panel page: Geist, the sticky nav, <main>, and
 * the footer. Used by app/(site)/layout.tsx and app/not-found.tsx.
 *
 * Geist is loaded here rather than in the root layout so that next/font only
 * preloads it on routes that render this shell. The Ember homepage uses
 * Unbounded and Inter and never paints a Geist glyph; loading it in the root
 * cost ~138 KB of preloaded woff2 there, competing with the fonts it does use.
 *
 * `data-theme="instrument"` re-declares --font-sans/--font-mono where the
 * Geist variables actually exist — see the rule in app/globals.css.
 */
export function InstrumentShell({ children }: { children: ReactNode }) {
  return (
    <div
      data-theme="instrument"
      className={cn(GeistSans.variable, GeistMono.variable, "flex flex-1 flex-col")}
    >
      <Nav />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
