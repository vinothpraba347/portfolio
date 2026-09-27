import { type ReactNode } from "react";
import { Masthead } from "@/components/layout/Masthead";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/providers/MotionProvider";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[300] focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-coal"
      >
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Masthead />
      <main id="main" className="pt-16">
        {children}
      </main>
      <SiteFooter />
    </MotionProvider>
  );
}
