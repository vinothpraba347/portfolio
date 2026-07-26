"use client";

import { motion } from "framer-motion";
import { Boxes, Box, ArrowRight, Zap, Layers, GitBranch } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";

export default function MicroFrontendPage() {
  return (
    <PageTransition>
      <section className="relative mx-auto max-w-5xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Architecture"
          title="Micro Frontend Migration"
          description="From monolith to modular — an animated journey showing how independent deployments and scalable teams transform the architecture."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard hover={false} className="h-full">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
                  <Box size={14} className="text-red-400" />
                </div>
                <h3 className="text-sm font-semibold">Before: Monolith</h3>
              </div>
              <div className="space-y-2">
                {[
                  "Single deployment unit",
                  "Tightly coupled code",
                  "Blocked releases",
                  "Team dependencies",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="rounded-lg border border-red-500/10 bg-red-500/5 px-3 py-2 text-xs text-text-secondary"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard hover={false} className="h-full border-accent/20">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-success/10">
                  <Boxes size={14} className="text-accent-success" />
                </div>
                <h3 className="text-sm font-semibold">
                  After: Micro Frontends
                </h3>
              </div>
              <div className="space-y-2">
                {[
                  "Independent deployments",
                  "Decoupled architecture",
                  "Parallel team velocity",
                  "Scalable by domain",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="rounded-lg border border-accent-success/10 bg-accent-success/5 px-3 py-2 text-xs text-text-secondary"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <div className="flex items-center gap-3 rounded-full border border-accent/20 bg-accent/5 px-6 py-2">
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowRight size={16} className="text-accent" />
            </motion.div>
            <span className="font-mono text-xs text-accent">
              Migration Path
            </span>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Layers,
              title: "Shared Library",
              description:
                "A common component library ensures UI consistency across all micro frontends while keeping bundles lean.",
            },
            {
              icon: GitBranch,
              title: "Independent CI/CD",
              description:
                "Each micro frontend has its own pipeline, enabling teams to deploy without coordinating with others.",
            },
            {
              icon: Zap,
              title: "Performance",
              description:
                "Code splitting and lazy loading at the micro frontend level reduces initial bundle size significantly.",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard hover={false}>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
