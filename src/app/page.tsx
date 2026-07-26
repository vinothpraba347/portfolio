"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MessageSquare,
  FolderGit2,
  Network,
  GitBranch,
  Bot,
  Library,
  Boxes,
  Github,
  ArrowRight,
  Sparkles,
  ChevronDown,
  FileText,
} from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { GlassCard } from "@/components/shared/GlassCard";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { TextReveal } from "@/components/shared/TextReveal";
import { resumeData } from "@/lib/ai/resume-data";

const quickNavItems = [
  {
    label: "AI Chat",
    description: "Talk with my AI assistant",
    href: "/chat",
    icon: MessageSquare,
  },
  {
    label: "Projects",
    description: "Explore 4 enterprise products",
    href: "/projects",
    icon: FolderGit2,
  },
  {
    label: "Skills",
    description: "Neural network of my tech stack",
    href: "/skills",
    icon: Network,
  },
  {
    label: "Experience",
    description: "My journey as a developer",
    href: "/experience",
    icon: GitBranch,
  },
  {
    label: "AI Engineering",
    description: "How I use AI tools daily",
    href: "/ai-engineering",
    icon: Bot,
  },
  {
    label: "Shared Library",
    description: "Reusable architecture across products",
    href: "/shared-library",
    icon: Library,
  },
  {
    label: "Micro Frontend",
    description: "Architecture migration animation",
    href: "/micro-frontend",
    icon: Boxes,
  },
  {
    label: "GitHub",
    description: "Live stats and contributions",
    href: "/github",
    icon: Github,
  },
  {
    label: "Resume",
    description: "Interactive timeline + download",
    href: "/resume",
    icon: FileText,
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <PageTransition>
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 md:px-8">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6 flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-xs font-mono text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-success" />
            </span>
            System Online
          </motion.div>

          <motion.h1
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl"
          >
            <TextReveal>VINOTH P</TextReveal>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-4 text-xl text-text-secondary md:text-2xl"
          >
            Software Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-2 max-w-2xl text-base text-text-secondary/80 md:text-lg"
          >
            Building Enterprise Frontend Systems
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {["React", "Next.js", "TypeScript", "AI Assisted Development"].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-text-secondary"
                >
                  {tech}
                </span>
              ),
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-10"
          >
            <MagneticButton onClick={() => router.push("/chat")}>
              <Sparkles size={16} className="mr-2" />
              Talk with AI
              <ArrowRight size={16} className="ml-2" />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-16 flex flex-col items-center gap-2"
          >
            <span className="text-xs font-mono text-text-secondary/40">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={16} className="text-text-secondary/40" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickNavItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <GlassCard
                  onClick={() => router.push(item.href)}
                  className="group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20">
                      <Icon size={18} className="text-accent" />
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-text-secondary/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{item.label}</h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 md:px-8">
        <GlassCard
          hover={false}
          className="flex flex-col items-center gap-4 text-center"
        >
          <p className="text-sm text-text-secondary">
            Press{" "}
            <kbd className="rounded bg-white/10 px-2 py-0.5 text-xs">⌘ K</kbd>{" "}
            to open the command palette
          </p>
          <p className="font-mono text-xs text-text-secondary/50">
            {resumeData.location} · {resumeData.email}
          </p>
        </GlassCard>
      </section>
    </PageTransition>
  );
}
