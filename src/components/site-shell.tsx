import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type SiteShellProps = {
  children: ReactNode;
};

/** Perimeter-style outer frame: thin black border, white field. */
export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="flex min-h-full flex-col p-2 sm:p-3">
      <div className="flex min-h-[calc(100dvh-1rem)] flex-1 flex-col border border-ink bg-background sm:min-h-[calc(100dvh-1.5rem)]">
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
      </div>
    </div>
  );
}
