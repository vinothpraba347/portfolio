import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Figure } from "@/components/editorial/Figure";
import { PullQuote } from "@/components/editorial/PullQuote";
import { ChapterHeading } from "@/components/editorial/ChapterHeading";
import { Reveal } from "@/components/editorial/Reveal";
import { Tag } from "@/components/ui/Tag";
import { representativeUI } from "@/components/representative-ui";
import { experience } from "@/data/experience";
import type { Project } from "@/data/projects";

interface CaseStudyProps {
  project: Project;
  index: number;
  prev?: { slug: string; name: string };
  next?: { slug: string; name: string };
}

const metaRows = (project: Project): [string, string][] => [
  ["Company", experience.company],
  ["Role", experience.role],
  ["Domain", project.domain],
  ["Year", project.timeline],
];

export function CaseStudy({ project, index, prev, next }: CaseStudyProps) {
  const RepUI = representativeUI[project.slug];
  const numeral = String(index + 1).padStart(2, "0");

  return (
    <article className="mx-auto w-full max-w-site px-5 pb-24 pt-12 md:px-8 md:pt-16">
      <Link
        href="/#work"
        className="group mono-eyebrow inline-flex items-center gap-2 text-paper-muted transition-colors hover:text-paper"
      >
        <ArrowLeft
          size={12}
          aria-hidden="true"
          className="transition-transform duration-300 ease-cine group-hover:-translate-x-1"
        />
        All work
      </Link>

      <header className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8">
        <div className="col-span-12 lg:col-span-9">
          <Eyebrow index={numeral}>Project — {project.timeline}</Eyebrow>
          <h1 className="mt-6 font-serif text-display text-paper">
            {project.name}
          </h1>
          <p className="mt-4 max-w-prose font-serif text-h3 italic leading-snug text-accent">
            {project.tagline}
          </p>
          <p className="mt-6 max-w-prose text-body-lg leading-relaxed text-paper-muted">
            {project.overview}
          </p>
        </div>

        <dl className="col-span-12 lg:col-span-3 lg:self-end">
          {metaRows(project).map(([label, value]) => (
            <div
              key={label}
              className="border-t border-line py-3 lg:first:border-t-0 lg:first:pt-0"
            >
              <dt className="mono-eyebrow text-paper-subtle">{label}</dt>
              <dd className="mt-1.5 text-small text-paper">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {RepUI && (
        <Reveal className="mt-14 md:mt-20">
          <Figure caption="Representative interface — interactive recreation">
            <RepUI />
          </Figure>
        </Reveal>
      )}

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-24">
        <div className="col-span-12 lg:col-span-7">
          <ChapterHeading number="01" title="The Problem" />
          <Reveal>
            <p className="mt-6 max-w-prose text-body-lg leading-relaxed text-paper-muted">
              {project.problem}
            </p>
          </Reveal>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <PullQuote>{project.impact[0]}</PullQuote>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          <ChapterHeading number="02" title="Approach" />
          <Reveal>
            <p className="mt-6 max-w-prose text-body leading-relaxed text-paper-muted">
              {project.approach}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-8">
          <ChapterHeading number="03" title="What I Built" />
          <Reveal>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {project.contribution.map((item, i) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-t border-line py-4"
                >
                  <span
                    aria-hidden="true"
                    className="font-serif text-sm italic text-accent"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-small leading-relaxed text-paper-muted">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          <ChapterHeading number="04" title="Architecture" />
          <Reveal>
            <p className="mt-6 max-w-prose text-body leading-relaxed text-paper-muted">
              {project.architecture}
            </p>
          </Reveal>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <ChapterHeading number="05" title="Key Decisions" />
          <Reveal>
            <ul className="mt-6">
              {project.keyDecisions.map((item) => (
                <li
                  key={item}
                  className="border-t border-line py-4 text-small leading-relaxed text-paper-muted last:border-b"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-6">
          <ChapterHeading number="06" title="Engineering Challenges" />
          <Reveal>
            <ol className="mt-6">
              {project.challenges.map((item, i) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 border-t border-line py-4 last:border-b"
                >
                  <span
                    aria-hidden="true"
                    className="font-serif text-sm italic text-paper-subtle"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-small leading-relaxed text-paper-muted">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <ChapterHeading number="07" title="Impact" />
          <Reveal>
            <ul className="mt-6">
              {project.impact.map((item) => (
                <li
                  key={item}
                  className="border-t border-line py-4 text-small leading-relaxed text-paper-muted last:border-b"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          <ChapterHeading number="08" title="Reflection" />
          <Reveal>
            <p className="mt-6 max-w-prose font-serif text-h3 italic leading-snug text-paper-muted">
              {project.reflection}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-16">
        <ChapterHeading number="09" title="Stack" />
        <Reveal>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </Reveal>
      </div>

      <nav
        aria-label="More projects"
        className="mt-20 grid grid-cols-2 gap-6 border-t border-line pt-8"
      >
        {prev ? (
          <Link href={`/work/${prev.slug}`} className="group text-left">
            <span className="mono-eyebrow flex items-center gap-2 text-paper-subtle">
              <ArrowLeft
                size={12}
                aria-hidden="true"
                className="transition-transform duration-300 ease-cine group-hover:-translate-x-1"
              />
              Previous
            </span>
            <span className="mt-2 block font-serif text-h3 text-paper transition-colors group-hover:text-accent">
              {prev.name}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/work/${next.slug}`} className="group text-right">
            <span className="mono-eyebrow flex items-center justify-end gap-2 text-paper-subtle">
              Next
              <ArrowRight
                size={12}
                aria-hidden="true"
                className="transition-transform duration-300 ease-cine group-hover:translate-x-1"
              />
            </span>
            <span className="mt-2 block font-serif text-h3 text-paper transition-colors group-hover:text-accent">
              {next.name}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
