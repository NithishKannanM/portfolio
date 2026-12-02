"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Copies the address for anyone whose mailto: opens the wrong app, or none.
 * The confirmation is announced through a polite live region, and the button
 * keeps a stable accessible name so focus doesn't lose its label mid-flip.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked (insecure context, permissions). The address is on
      // screen right beside the button, so there is nothing to fall back to.
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ember-line text-ember-fg transition-colors hover:border-ember-a1 hover:text-ember-a1"
      >
        {copied ? <Check aria-hidden size={18} /> : <Copy aria-hidden size={18} />}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}
