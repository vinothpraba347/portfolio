import { SectionHeader } from "@/components/editorial/SectionHeader";
import { Reveal } from "@/components/editorial/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-site scroll-mt-16 px-5 py-20 md:px-8 md:py-28"
    >
      <SectionHeader
        eyebrow="Experience"
        index="05"
        title="Production work, not side projects."
      />

      <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-8 md:mt-20">
        <Reveal className="col-span-12 md:col-span-3">
          <p className="font-serif text-h2 italic text-paper-muted">2024 —</p>
          <p className="mono-eyebrow mt-2 text-paper-subtle">
            Present · {experience.location}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="col-span-12 md:col-span-8">
          <h3 className="text-h1 text-paper">{experience.company}</h3>
          <p className="mono-eyebrow mt-3 text-accent">{experience.role}</p>

          <ul className="mt-8 max-w-prose">
            {experience.highlights.slice(0, 4).map((highlight, i) => (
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

          <ArrowLink href="/experience" className="mt-8">
            Full experience
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
