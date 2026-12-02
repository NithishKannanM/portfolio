import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import type { ReactNode } from "react";

import { CopyEmail } from "@/components/ember/copy-email";
import { Tile } from "@/components/ember/tile";
import { site } from "@/lib/site";

/**
 * Closing tile: page-coloured, outlined in the primary accent. Email is the
 * one filled button — it is the action the tile exists for — with a copy
 * button beside it; the profiles and the résumé sit below as outlined pills.
 * Every target is at least 44px tall.
 */
const [emailLocal, emailDomain] = site.email.split("@");

export function ContactTile() {
  return (
    <Tile
      wide
      aria-labelledby="contact-title"
      className="justify-between gap-6 border-ember-a1 bg-ember-bg"
    >
      <h2
        id="contact-title"
        className="text-chrome self-start font-display text-[34px] leading-none font-black uppercase"
      >
        Say hi
      </h2>

      <div className="flex flex-col gap-3">
        {/* Never wraps: the copy button stays beside the address. On phones
            the icon goes and the text steps down a size so the address fits
            on one line at 390px; narrower than that it breaks inside the
            button (min-w-0) rather than pushing the copy button below. */}
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-full bg-ember-a1 px-3.5 py-2 text-[14px] font-medium text-ember-ink transition-colors hover:bg-ember-a2 sm:px-5 sm:text-[15px]"
          >
            <Mail aria-hidden size={18} className="hidden shrink-0 sm:block" />
            {/* If it has to break, break before the "@", never mid-word. */}
            <span className="[overflow-wrap:anywhere]">
              {emailLocal}
              <wbr />@{emailDomain}
            </span>
          </a>
          <CopyEmail email={site.email} />
        </div>

        <div className="flex flex-wrap gap-2">
          <Pill href={site.socials.github} icon={<Github aria-hidden size={17} />}>
            GitHub <ArrowUpRight aria-hidden size={15} />
          </Pill>
          <Pill href={site.socials.linkedin} icon={<Linkedin aria-hidden size={17} />}>
            LinkedIn <ArrowUpRight aria-hidden size={15} />
          </Pill>
          <Pill href={site.resume} icon={<ArrowDown aria-hidden size={17} />}>
            Résumé
          </Pill>
        </div>
      </div>
    </Tile>
  );
}

function Pill({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ember-line px-4 text-[15px] text-ember-fg transition-colors hover:border-ember-a1 hover:text-ember-a1"
    >
      {icon}
      <span className="inline-flex items-center gap-1">{children}</span>
    </a>
  );
}
