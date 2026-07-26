"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { cn } from "@/lib/utils/cn";

interface ProjectCardProps {
  project: {
    slug: string;
    name: string;
    tagline: string;
    tech: string[];
    overview: string;
    technologies: string[];
    timeline: string;
  };
  index: number;
  onClick: () => void;
}

export function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard onClick={onClick} className="group h-full">
        <div className="flex h-full flex-col">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20">
              <Layers size={18} className="text-accent" />
            </div>
            <span className="font-mono text-xs text-text-secondary/50">
              {project.timeline}
            </span>
          </div>

          <h3 className="text-lg font-semibold tracking-tight">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-accent">{project.tagline}</p>
          <p className="mt-3 flex-1 text-sm text-text-secondary line-clamp-3">
            {project.overview}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-text-secondary"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-text-secondary">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-1 text-xs text-text-secondary/50 transition-colors group-hover:text-accent">
            View details
            <ArrowRight
              size={12}
              className="transition-transform group-hover:translate-x-1"
            />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
