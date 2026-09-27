"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Figure } from "@/components/editorial/Figure";
import { representativeUI } from "@/components/representative-ui";
import type { Project } from "@/data/projects";

interface ProjectSceneProps {
  project: Project;
  index: number;
  total: number;
}

export function ProjectScene({ project, index, total }: ProjectSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const RepUI = representativeUI[project.slug];
  const numeral = String(index + 1).padStart(2, "0");

  // As the next scene slides over this one, dim and settle it back.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0.35]);

  return (
    <article
      ref={ref}
      className="md:sticky md:top-16"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        style={{ scale, opacity }}
        className="flex min-h-0 flex-col border-t border-line bg-coal md:min-h-[calc(100svh-4rem)] md:origin-top"
      >
        <div className="mx-auto grid w-full max-w-site flex-1 grid-cols-12 items-center gap-x-6 gap-y-8 px-5 py-14 md:px-8 md:py-10">
          {/* Scene metadata + title */}
          <div className="col-span-12 lg:col-span-5">
            <p className="mono-eyebrow flex items-baseline gap-3 text-paper-subtle">
              <span className="font-serif text-lg italic text-accent">
                {numeral}
              </span>
              <span>
                / {String(total).padStart(2, "0")} — {project.domain} ·{" "}
                {project.timeline}
              </span>
            </p>

            <h3 className="mt-5 font-serif text-display text-paper">
              {project.name}
            </h3>
            <p className="mt-3 font-serif text-h3 italic text-paper-muted">
              {project.tagline}
            </p>

            <p className="mt-6 max-w-md text-small leading-relaxed text-paper-muted">
              {project.overview}
            </p>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-subtle">
              {project.technologies.join(" · ")}
            </p>

            <Link
              href={`/work/${project.slug}`}
              className="group mono-eyebrow mt-8 inline-flex items-center gap-2 text-accent transition-colors hover:text-accent-hover"
            >
              <span className="link-underline">View case study</span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 ease-cine group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Visual */}
          <div className="col-span-12 lg:col-span-7">
            <Figure caption="Representative interface — recreated pattern">
              {RepUI ? (
                <RepUI />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center border border-line bg-panel font-mono text-xs text-paper-subtle">
                  {project.name}
                </div>
              )}
            </Figure>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
