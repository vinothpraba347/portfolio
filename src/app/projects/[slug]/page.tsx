"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Target,
  Code2,
  GitBranch,
  Zap,
  TrendingUp,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { GlassCard } from "@/components/shared/GlassCard";
import { resumeData } from "@/lib/ai/resume-data";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const project = resumeData.projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <PageTransition>
        <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col items-center justify-center px-4 py-20">
          <h1 className="text-2xl font-bold">Project not found</h1>
          <button
            onClick={() => router.push("/projects")}
            className="mt-4 text-accent hover:underline"
          >
            ← Back to projects
          </button>
        </section>
      </PageTransition>
    );
  }

  const sections = [
    {
      icon: Target,
      title: "Problem",
      content: project.problem,
    },
    {
      icon: Code2,
      title: "Architecture",
      content: project.architecture,
    },
  ];

  const listSections = [
    {
      icon: GitBranch,
      title: "My Contributions",
      items: project.contribution,
    },
    {
      icon: Zap,
      title: "Challenges Solved",
      items: project.challenges,
    },
    {
      icon: TrendingUp,
      title: "Impact",
      items: project.impact,
    },
  ];

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-20">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push("/projects")}
          className="mb-8 flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft size={14} />
          Back to projects
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-2 flex items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-text-secondary">
              <Calendar size={10} />
              {project.timeline}
            </span>
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 font-mono text-xs text-accent"
              >
                {t}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {project.name}
          </h1>
          <p className="mt-2 text-lg text-accent">{project.tagline}</p>
          <p className="mt-4 text-base text-text-secondary">
            {project.overview}
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-4">
          {sections.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <GlassCard hover={false}>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                      <Icon size={14} className="text-accent" />
                    </div>
                    <h2 className="text-base font-semibold">{section.title}</h2>
                  </div>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {section.content}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-1">
          {listSections.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <GlassCard hover={false}>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                      <Icon size={14} className="text-accent" />
                    </div>
                    <h2 className="text-base font-semibold">{section.title}</h2>
                  </div>
                  <ul className="space-y-2">
                    {section.items.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-accent-success"
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex items-center justify-between"
        >
          <button
            onClick={() => router.push("/projects")}
            className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft size={14} />
            All projects
          </button>
          <button
            onClick={() => router.push("/chat")}
            className="flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-4 py-2 text-sm text-accent transition-colors hover:bg-accent/10"
          >
            Ask AI about this project
          </button>
        </motion.div>
      </section>
    </PageTransition>
  );
}
