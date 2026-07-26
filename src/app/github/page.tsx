"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Code2, Star, Users } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { resumeData } from "@/lib/ai/resume-data";

export default function GitHubPage() {
  const username = resumeData.github.replace("https://github.com/", "");

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-3xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Open Source"
          title="GitHub"
          description="Connect with me on GitHub to see my code and contributions."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <GlassCard hover={false}>
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-secondary">
                <Github size={36} className="text-white" />
              </div>

              <div>
                <h3 className="text-xl font-bold">{username}</h3>
                <p className="mt-1 text-sm text-text-secondary">
                  Frontend Engineer · Bangalore, India
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {resumeData.skills.languagesAndFrameworks.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <MagneticButton
                onClick={() => window.open(resumeData.github, "_blank")}
              >
                <Github size={16} className="mr-2" />
                Visit GitHub Profile
                <ExternalLink size={14} className="ml-2" />
              </MagneticButton>
            </div>
          </GlassCard>
        </motion.div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { icon: Code2, label: "Repositories", value: "—" },
            { icon: Star, label: "Stars", value: "—" },
            { icon: Users, label: "Followers", value: "—" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <GlassCard hover={false} className="text-center">
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                    <Icon size={14} className="text-accent" />
                  </div>
                  <p className="mt-3 text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-text-secondary">{stat.label}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center text-xs text-text-secondary/50"
        >
          Live GitHub stats require a GitHub token. Visit the profile directly
          for full details.
        </motion.p>
      </section>
    </PageTransition>
  );
}
