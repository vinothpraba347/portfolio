"use client";

import { motion } from "framer-motion";
import { Library, Box, ArrowRight } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { resumeData } from "@/lib/ai/resume-data";

export default function SharedLibraryPage() {
  return (
    <PageTransition>
      <section className="relative mx-auto max-w-5xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Architecture"
          title="Shared Component Library"
          description="One library. Four products. Zero duplication. Built with Storybook for documentation and cross-team consistency."
        />

        <div className="mt-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="glass-strong relative z-10 flex flex-col items-center rounded-2xl border border-accent/30 px-8 py-6 shadow-glow">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary">
                <Library size={24} className="text-white" />
              </div>
              <h3 className="mt-3 text-sm font-bold">Shared Library</h3>
              <p className="text-xs text-text-secondary">
                Storybook · TypeScript
              </p>
            </div>
            <div className="absolute inset-0 rounded-2xl bg-accent/20 blur-2xl" />
          </motion.div>

          <div className="my-8 flex flex-col items-center gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="h-8 w-px bg-gradient-to-b from-accent/50 to-accent/10"
              />
            ))}
          </div>

          <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-4">
            {resumeData.projects.map((project, i) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
              >
                <GlassCard hover={false} className="text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                    <Box size={16} className="text-accent" />
                  </div>
                  <h4 className="mt-3 text-xs font-semibold leading-tight">
                    {project.name}
                  </h4>
                  <p className="mt-1 font-mono text-[10px] text-text-secondary/50">
                    {project.tech.join(" · ")}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Consistency",
              description:
                "All 4 products share the same UI components, ensuring a unified user experience across the platform.",
            },
            {
              title: "Maintainability",
              description:
                "Bug fixes and improvements happen in one place. Updates propagate to all products automatically.",
            },
            {
              title: "Documentation",
              description:
                "Every component is documented with Storybook, enabling cross-team collaboration and onboarding.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard hover={false}>
                <h3 className="text-sm font-semibold text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <GlassCard
            hover={false}
            className="flex flex-col items-center gap-3 text-center"
          >
            <p className="text-sm text-text-secondary">
              The shared library integrates across all 4 projects, reducing
              redundant code and improving cross-team consistency.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-text-secondary/50">
              <span className="rounded bg-white/5 px-2 py-1">React.js</span>
              <ArrowRight size={10} />
              <span className="rounded bg-white/5 px-2 py-1">TypeScript</span>
              <ArrowRight size={10} />
              <span className="rounded bg-white/5 px-2 py-1">Tailwind CSS</span>
              <ArrowRight size={10} />
              <span className="rounded bg-white/5 px-2 py-1">Storybook</span>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </PageTransition>
  );
}
