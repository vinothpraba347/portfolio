"use client";

import { type ReactNode, useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { FloatingGradients } from "@/components/effects/FloatingGradients";
import { MouseSpotlight } from "@/components/effects/MouseSpotlight";
import { ParticleBackground } from "@/components/effects/ParticleBackground";
import { BootScreen } from "@/components/effects/BootScreen";
import { CommandPalette } from "@/components/command-palette/CommandPalette";
import { useLenis } from "@/hooks/useLenis";

export function AppShell({ children }: { children: ReactNode }) {
  useLenis();
  const [booted, setBooted] = useState(false);
  const [hasBooted, setHasBooted] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("vinoth-ai-booted");
    if (stored === "true") {
      setBooted(true);
      setHasBooted(true);
    }
  }, []);

  const handleBootComplete = () => {
    setBooted(true);
    setHasBooted(true);
    sessionStorage.setItem("vinoth-ai-booted", "true");
  };

  return (
    <>
      {!hasBooted && <BootScreen onComplete={handleBootComplete} />}
      <ParticleBackground />
      <FloatingGradients />
      <MouseSpotlight />
      <CursorGlow />
      {booted && (
        <>
          <Navbar />
          <CommandPalette />
        </>
      )}
      <main className="relative z-10 pt-16">{children}</main>
      <Footer />
    </>
  );
}
