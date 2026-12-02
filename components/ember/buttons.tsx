import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The Ember buttons: fully round, flat, 44px minimum. `primary` is the one
 * filled action in a group; `outline` is everything else. Internal routes go
 * through next/link; files, mail, and other sites are plain anchors.
 */
export function ButtonLink({
  href,
  children,
  variant = "outline",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}) {
  const classes = cn(
    "inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-base transition-colors",
    variant === "primary"
      ? "bg-ember-a1 font-medium text-ember-ink hover:bg-ember-a2"
      : "border border-ember-line text-ember-fg hover:border-ember-a1 hover:text-ember-a1",
    className,
  );

  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
