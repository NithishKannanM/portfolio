import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The core surface of the site: an Ember tile — 28px radius, outlined, one
 * tone up from the page. `corners` is accepted for compatibility and no
 * longer drawn (the instrument-panel crop-marks are gone).
 */
export function Panel({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  corners?: boolean;
  as?: "div" | "article" | "section" | "li";
}) {
  return (
    <Tag
      className={cn(
        "overflow-hidden rounded-tile border border-line bg-panel",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Panel header: a label on the left, an optional readout on the right. */
export function PanelHeader({
  label,
  aside,
  className,
}: {
  label: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 px-6 pt-5",
        className,
      )}
    >
      <span className="label">{label}</span>
      {aside ? <span className="label text-dim">{aside}</span> : null}
    </div>
  );
}

/** The small label (13px Inter, muted). */
export function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={cn("label", className)}>{children}</span>;
}

/** Full-bleed hairline used to separate page sections. */
export function Rule({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-line", className)} />;
}
