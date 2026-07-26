"use client";

import { motion } from "framer-motion";
import { Bot, Zap, CheckCircle2 } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { resumeData } from "@/lib/ai/resume-data";

export default function AIEngineeringPage() {
  return (
    <PageTransition>
      <section className="relative mx-auto max-w-5xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Workflow"
          title="AI Assisted Engineering"
          description="How I leverage AI tools to accelerate development — from code generation to architecture planning."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {resumeData.aiTools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <GlassCard hover={false} className="h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20">
                    <Bot size={20} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold">{tool.name}</h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {tool.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {tool.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-text-secondary"
                        >
                          <CheckCircle2
                            size={8}
                            className="text-accent-success"
                          />
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <GlassCard hover={false}>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                <Zap size={18} className="text-accent" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">AI-First Development</h3>
                <p className="mt-1 text-sm text-text-secondary">
                  AI tools are integrated into every stage of my workflow —
                  planning, coding, testing, and reviewing. This approach
                  reduces boilerplate, catches edge cases early, and accelerates
                  delivery without compromising code quality.
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </PageTransition>
  );
}
