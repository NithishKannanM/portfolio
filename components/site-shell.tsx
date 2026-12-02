import type { ReactNode } from "react";

import { ContactTile } from "@/components/ember/contact-tile";
import { EmberNav } from "@/components/ember/ember-nav";
import { Grain } from "@/components/ember/grain";
import { SiteFooter } from "@/components/footer";
import { HideOn } from "@/components/hide-on";

/**
 * Chrome for every page except the homepage (which composes the same parts
 * around its bento): the Ember ground and grain, the nav on the homepage's
 * 1200px frame, <main>, the "Say hi" tile as the close, and the footer.
 * Used by app/(site)/layout.tsx, so the 404 gets it too.
 *
 * "Say hi" is dropped on /contact, which is a contact page already.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div data-theme="ember" className="relative flex flex-1 flex-col bg-ember-bg text-ember-fg">
      <Grain />
      <div className="relative z-[1] flex flex-1 flex-col">
        <div className="mx-auto w-full max-w-[1200px] px-6">
          <EmberNav />
        </div>
        <main id="main" className="flex-1">
          {children}
        </main>
        <HideOn paths={["/contact"]}>
          <div className="mx-auto flex w-full max-w-[1200px] flex-col px-6 pt-16">
            <ContactTile />
          </div>
        </HideOn>
        <SiteFooter />
      </div>
    </div>
  );
}
