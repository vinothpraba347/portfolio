"use client";

import { Sparkles, Mail, Linkedin, Github } from "lucide-react";
import { resumeData } from "@/lib/ai/resume-data";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-8">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-accent to-accent-secondary">
            <Sparkles size={12} className="text-white" />
          </div>
          <span>
            Vinoth<span className="text-accent">.AI</span> OS · v1.0.0
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`mailto:${resumeData.email}`}
            className="text-text-secondary transition-colors hover:text-accent"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
          <a
            href={resumeData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary transition-colors hover:text-accent"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={resumeData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary transition-colors hover:text-accent"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
        </div>

        <p className="font-mono text-xs text-text-secondary/50">
          © 2024 Vinoth P · Built with Next.js & AI
        </p>
      </div>
    </footer>
  );
}
