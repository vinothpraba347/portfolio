"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { resumeData } from "@/lib/ai/resume-data";

export default function ProjectsPage() {
  const router = useRouter();

  return (
    <PageTransition>
      <section className="relative mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Projects"
          description="4 enterprise healthcare applications built with React.js, Next.js, and TypeScript. Each product solves complex real-world problems."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {resumeData.projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onClick={() => router.push(`/projects/${project.slug}`)}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-sm text-text-secondary">
              All 4 products share a single component library for consistency
              and maintainability. Explore the{" "}
              <button
                onClick={() => router.push("/shared-library")}
                className="text-accent underline-offset-2 hover:underline"
              >
                Shared Library
              </button>{" "}
              architecture.
            </p>
          </div>
        </motion.div>
      </section>
    </PageTransition>
  );
}
