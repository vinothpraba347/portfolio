"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  CheckCircle2,
  MapPin,
  Calendar,
} from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { resumeData } from "@/lib/ai/resume-data";

export default function ExperiencePage() {
  return (
    <PageTransition>
      <section className="relative mx-auto max-w-3xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          description="My professional journey and key highlights."
        />

        <div className="mt-12 relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent md:left-1/2" />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative mb-8 pl-12 md:pl-0"
          >
            <div className="absolute left-2.5 top-2 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg md:left-1/2 md:-translate-x-1/2" />

            <div className="md:w-1/2 md:pr-8">
              <GlassCard hover={false}>
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary">
                    <Briefcase size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      {resumeData.experience.role}
                    </h3>
                    <p className="text-xs text-accent">
                      {resumeData.experience.company}
                    </p>
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-3 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Calendar size={10} />
                    {resumeData.experience.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={10} />
                    {resumeData.experience.location}
                  </span>
                </div>

                <ul className="space-y-2">
                  {resumeData.experience.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <CheckCircle2
                        size={12}
                        className="mt-1 shrink-0 text-accent-success"
                      />
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative pl-12 md:pl-0"
          >
            <div className="absolute left-2.5 top-2 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent-secondary bg-bg md:left-1/2 md:-translate-x-1/2" />

            <div className="md:w-1/2 md:ml-auto md:pl-8">
              <GlassCard hover={false}>
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-secondary to-accent">
                    <GraduationCap size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      {resumeData.education.degree}
                    </h3>
                    <p className="text-xs text-accent-secondary">
                      {resumeData.education.institution}
                    </p>
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-3 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Calendar size={10} />
                    {resumeData.education.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={10} />
                    {resumeData.education.location}
                  </span>
                  <span className="rounded bg-white/5 px-2 py-0.5 font-mono">
                    CGPA: {resumeData.education.cgpa}
                  </span>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
