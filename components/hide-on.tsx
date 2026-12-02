"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Renders its children everywhere except on the given paths. Lets a shared
 *  layout drop a block on one page (the "Say hi" tile on /contact) without
 *  every other page having to opt in. Children can be server components. */
export function HideOn({ paths, children }: { paths: string[]; children: ReactNode }) {
  const pathname = usePathname();
  return paths.includes(pathname) ? null : children;
}
