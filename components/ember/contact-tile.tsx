import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

import { ButtonLink } from "@/components/ember/buttons";
import { CopyEmail } from "@/components/ember/copy-email";
import { Tile } from "@/components/ember/tile";
import { site } from "@/lib/site";

const [emailLocal, emailDomain] = site.email.split("@");

/**
 * The page's close: full width, page-coloured, outlined in the primary
 * accent. "Say hi" on the left at the stat size; on the right the email as
 * the one filled button with a copy button beside it, and the profiles and
 * the résumé as outlined pills. Stacks below `lg`.
 */
export function ContactTile() {
  return (
    <Tile
      aria-labelledby="contact-title"
      className="gap-8 border-ember-a1 bg-ember-bg sm:col-span-full lg:flex-row lg:items-end lg:justify-between"
    >
      <h2
        id="contact-title"
        className="text-chrome self-start font-display text-[56px] leading-none font-black uppercase"
      >
        Say hi
      </h2>

      <div className="flex flex-col gap-3 lg:items-end">
        {/* Never wraps: the copy button stays beside the address; on a narrow
            phone the address breaks at the "@" inside its button instead. */}
        <div className="flex items-center gap-2">
          <ButtonLink href={`mailto:${site.email}`} variant="primary" className="min-w-0">
            <Mail aria-hidden size={18} className="hidden shrink-0 sm:block" />
            <span className="[overflow-wrap:anywhere]">
              {emailLocal}
              <wbr />@{emailDomain}
            </span>
          </ButtonLink>
          <CopyEmail email={site.email} />
        </div>

        <div className="flex flex-wrap gap-2 lg:justify-end">
          <ButtonLink href={site.socials.github}>
            <Github aria-hidden size={17} />
            GitHub <ArrowUpRight aria-hidden size={15} />
          </ButtonLink>
          <ButtonLink href={site.socials.linkedin}>
            <Linkedin aria-hidden size={17} />
            LinkedIn <ArrowUpRight aria-hidden size={15} />
          </ButtonLink>
          <ButtonLink href={site.resume}>
            <ArrowDown aria-hidden size={17} />
            Résumé
          </ButtonLink>
        </div>
      </div>
    </Tile>
  );
}
