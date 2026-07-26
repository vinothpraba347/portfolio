"use client";

import { motion } from "framer-motion";
import {
  Download,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  FileText,
} from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { resumeData } from "@/lib/ai/resume-data";

export default function ResumePage() {
  return (
    <PageTransition>
      <section className="relative mx-auto max-w-3xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Document"
          title="Resume"
          description="A complete overview of my background, experience, and skills."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <GlassCard hover={false}>
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  {resumeData.name}
                </h2>
                <p className="text-sm text-accent">{resumeData.title}</p>
                <p className="mt-1 text-sm text-text-secondary">
                  {resumeData.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-text-secondary">
                <a
                  href={`mailto:${resumeData.email}`}
                  className="flex items-center gap-2 hover:text-accent"
                >
                  <Mail size={12} /> {resumeData.email}
                </a>
                <span className="flex items-center gap-2">
                  <Phone size={12} /> {resumeData.phone}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={12} /> {resumeData.location}
                </span>
                <a
                  href={resumeData.linkedin}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-2 hover:text-accent"
                >
                  <Linkedin size={12} /> LinkedIn
                </a>
                <a
                  href={resumeData.github}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-2 hover:text-accent"
                >
                  <Github size={12} /> GitHub
                </a>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-accent">
                  Summary
                </h3>
                <p className="text-sm text-text-secondary">
                  {resumeData.summary}
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-accent">
                  Skills
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-text-secondary/50">
                      Languages & Frameworks
                    </p>
                    <p className="text-sm text-text-secondary">
                      {resumeData.skills.languagesAndFrameworks.join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary/50">
                      State & Forms
                    </p>
                    <p className="text-sm text-text-secondary">
                      {resumeData.skills.stateAndForms.join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary/50">
                      Styling & Tooling
                    </p>
                    <p className="text-sm text-text-secondary">
                      {resumeData.skills.stylingAndTooling.join(", ")}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-accent">
                  Experience
                </h3>
                <p className="text-sm font-medium">
                  {resumeData.experience.role} · {resumeData.experience.company}
                </p>
                <p className="text-xs text-text-secondary/50">
                  {resumeData.experience.period} ·{" "}
                  {resumeData.experience.location}
                </p>
                <ul className="mt-2 space-y-1">
                  {resumeData.experience.highlights.map((h, i) => (
                    <li key={i} className="text-sm text-text-secondary">
                      • {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-accent">
                  Projects
                </h3>
                <div className="space-y-2">
                  {resumeData.projects.map((p) => (
                    <div key={p.slug}>
                      <p className="text-sm font-medium">{p.name}</p>
                      <p className="text-xs text-text-secondary">{p.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-accent">
                  Education
                </h3>
                <p className="text-sm font-medium">
                  {resumeData.education.degree}
                </p>
                <p className="text-xs text-text-secondary">
                  {resumeData.education.institution} ·{" "}
                  {resumeData.education.period} · CGPA:{" "}
                  {resumeData.education.cgpa}
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center"
        >
          <MagneticButton onClick={() => window.print()}>
            <FileText size={16} className="mr-2" />
            Print / Save as PDF
            <Download size={14} className="ml-2" />
          </MagneticButton>
        </motion.div>
      </section>
    </PageTransition>
  );
}
