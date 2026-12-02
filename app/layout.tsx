import type { Metadata, Viewport } from "next";
import { inter, unbounded } from "@/components/ember/fonts";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/lib/site";

import "./globals.css";
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${site.url}/rss.xml` },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · ${site.role}`,
    description: site.description,
    // The site card (/api/og with no params). Pages with their own card —
    // posts, projects, lab instruments — set their own; the rest inherit this.
    images: [{ url: "/api/og", width: 1200, height: 630, alt: `${site.name} · ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.description,
    images: ["/api/og"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0c0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // One design on every page now, so its two families load here: Inter for
    // text, Unbounded for display. next/font self-hosts them with metric-
    // matched fallbacks and sets --font-inter / --font-unbounded on <html>,
    // which is what the @theme font tokens in globals.css resolve against.
    <html
      lang="en"
      className={`${inter.variable} ${unbounded.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Entrance animations start their targets at opacity 0 — Motion
          server-renders that inline style, and the hero sets it directly.
          Without JS there is nothing to animate them back in, so this
          override makes every animated element render in its final state.
          Only applies when scripting is off, so it costs nothing otherwise.
        */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ember-a1 focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ember-ink"
        >
          Skip to content
        </a>

        {/* Nav, <main id="main"> and footer come from the layout below this:
            app/(site)/layout.tsx for inner pages, app/page.tsx renders its own. */}
        <MotionProvider>{children}</MotionProvider>

        <script
          type="application/ld+json"
          // Person schema — helps search engines connect the site, the
          // GitHub account, and the name.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              url: site.url,
              email: `mailto:${site.email}`,
              jobTitle: site.role,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Chennai",
                addressRegion: "Tamil Nadu",
                addressCountry: "IN",
              },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Vellore Institute of Technology, Chennai",
              },
              sameAs: [site.socials.github, site.socials.linkedin],
            }),
          }}
        />
      </body>
    </html>
  );
}
