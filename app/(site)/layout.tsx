import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";

/**
 * Chrome for every page except the homepage: /work, /blog, /lab, /about,
 * /contact. The homepage (app/page.tsx) is the Ember bento and carries its own
 * nav, so it sits outside this group. A route group adds no URL segment.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
