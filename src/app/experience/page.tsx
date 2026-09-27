import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { Reveal } from "@/components/editorial/Reveal";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { personal } from "@/data/personal";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Software Engineer at Grasko Solutions — enterprise healthcare frontend systems with React, Next.js, and TypeScript.",
};

export default function ExperiencePage() {
  return (
    <section className="mx-auto w-full max-w-site px-5 py-14 md:px-8 md:py-20">
      <SectionHeader
        eyebrow="Experience"
        title="Where I've built."
        lede="Production enterprise work — real systems, real users, real constraints."
      />

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-8 md:mt-24">
        <Reveal className="col-span-12 md:col-span-3">
          <p className="font-serif text-h2 italic text-paper-muted">2024 —</p>
          <p className="mono-eyebrow mt-2 text-paper-subtle">
            Present · {experience.location}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="col-span-12 md:col-span-8">
          <h2 className="text-h1 text-paper">{experience.company}</h2>
          <p className="mono-eyebrow mt-3 text-accent">{experience.role}</p>

          <ul className="mt-10 max-w-prose">
            {experience.highlights.map((highlight, i) => (
              <li
                key={highlight}
                className="flex items-baseline gap-4 border-t border-line py-4 last:border-b"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-sm italic text-paper-subtle"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-small leading-relaxed text-paper-muted">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>

          <a
            href={personal.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mono-eyebrow mt-10 inline-flex items-center gap-1.5 border border-accent/50 px-4 py-2.5 text-accent transition-colors hover:bg-accent hover:text-coal"
          >
            Download resume
            <ArrowUpRight size={11} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-8 border-t border-line pt-6 md:mt-28">
        <Reveal className="col-span-12 md:col-span-3">
          <p className="font-serif text-h2 italic text-paper-muted">
            {education.period.split(" ")[0]} —{" "}
            {education.period.split(" ").at(-1)}
          </p>
          <p className="mono-eyebrow mt-2 text-paper-subtle">
            Education · {education.location}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="col-span-12 md:col-span-8">
          <h3 className="font-serif text-h2 text-paper">{education.degree}</h3>
          <p className="mt-2 text-small text-paper-muted">
            {education.institution}
          </p>
          <p className="mono-eyebrow mt-4 text-paper-subtle">
            {education.period} · CGPA {education.cgpa}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
