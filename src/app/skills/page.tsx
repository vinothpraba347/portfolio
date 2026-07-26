"use client";

import { motion } from "framer-motion";
import { Code2, Database, Palette } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { resumeData } from "@/lib/ai/resume-data";

const categories = [
  {
    icon: Code2,
    title: "Languages & Frameworks",
    skills: resumeData.skills.languagesAndFrameworks,
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Database,
    title: "State & Forms",
    skills: resumeData.skills.stateAndForms,
    color: "from-accent-secondary/20 to-accent-secondary/5",
  },
  {
    icon: Palette,
    title: "Styling & Tooling",
    skills: resumeData.skills.stylingAndTooling,
    color: "from-accent-success/20 to-accent-success/5",
  },
];

export default function SkillsPage() {
  return (
    <PageTransition>
      <section className="relative mx-auto max-w-5xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills"
          description="Technologies I use daily to build enterprise-grade frontend systems."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {categories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1, duration: 0.5 }}
              >
                <GlassCard hover={false} className="h-full">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.color}`}
                  >
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="text-sm font-semibold">{category.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: catIndex * 0.1 + skillIndex * 0.05,
                        }}
                        whileHover={{ scale: 1.05 }}
                        className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-accent/30 hover:text-accent"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <GlassCard hover={false}>
            <h3 className="text-sm font-semibold text-accent">
              AI Assisted Development
            </h3>
            <p className="mt-2 text-sm text-text-secondary">
              I leverage AI tools daily to accelerate development — from code
              generation to architecture planning.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {resumeData.aiTools.map((tool) => (
                <span
                  key={tool.name}
                  className="rounded-lg border border-accent-secondary/20 bg-accent-secondary/5 px-3 py-1.5 font-mono text-xs text-accent-secondary"
                >
                  {tool.name}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </PageTransition>
  );
}
