import { SectionHeader } from "@/components/editorial/SectionHeader";
import { Reveal } from "@/components/editorial/Reveal";
import { skillGroups, aiTools } from "@/data/skills";
import { projects } from "@/data/projects";

export function EngineeringSystem() {
  return (
    <section
      id="engineering"
      className="mx-auto w-full max-w-site scroll-mt-16 px-5 py-20 md:px-8 md:py-28"
    >
      <SectionHeader
        eyebrow="Engineering"
        index="04"
        title="Systems, not stacks."
        lede="The working areas I use daily — each tied to something shipped, not a wall of logos."
      />

      {/* System layers */}
      <div className="mt-14 md:mt-20">
        {skillGroups.map((group) => (
          <Reveal key={group.index}>
            <div className="grid grid-cols-12 gap-x-6 gap-y-3 border-t border-line py-8 md:py-10">
              <div className="col-span-12 flex items-baseline gap-4 md:col-span-4">
                <span
                  aria-hidden="true"
                  className="font-serif text-2xl italic text-accent"
                >
                  {group.index}
                </span>
                <h3 className="text-h2 text-paper">{group.title}</h3>
              </div>
              <p className="col-span-12 text-small leading-relaxed text-paper-muted md:col-span-4 md:self-center">
                {group.skills.join("  ·  ")}
              </p>
              <p className="col-span-12 font-mono text-[11px] leading-relaxed text-paper-subtle md:col-span-4 md:self-center md:text-right">
                {group.proof}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Shared library diagram */}
      <Reveal className="mt-20 border-t border-line pt-10 md:mt-28">
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
          <h3 className="text-h2 text-paper">One library. Four products.</h3>
          <p className="max-w-md text-small text-paper-muted">
            All four healthcare applications share a single component library —
            documented in Storybook, maintained in one place, integrated
            everywhere.
          </p>
        </div>

        <div className="mt-12">
          {/* Library node */}
          <div className="flex justify-center">
            <div className="border border-paper/20 bg-panel px-8 py-5 text-center">
              <p className="font-serif text-h3 text-paper">
                Shared Component Library
              </p>
              <p className="mono-eyebrow mt-2 text-paper-subtle">
                Storybook · TypeScript · Tailwind CSS
              </p>
            </div>
          </div>

          {/* Desktop connectors */}
          <div className="hidden md:block" aria-hidden="true">
            <div className="mx-auto h-10 w-px bg-line" />
            <div className="relative">
              <div className="absolute inset-x-[12.5%] top-0 h-px bg-line" />
            </div>
          </div>

          {/* Mobile connector */}
          <div
            className="mx-auto h-8 w-px bg-line md:hidden"
            aria-hidden="true"
          />

          {/* Product nodes */}
          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-0">
            <div
              className="absolute bottom-8 left-5 top-0 w-px bg-line md:hidden"
              aria-hidden="true"
            />
            {projects.map((project) => (
              <div key={project.slug} className="group relative">
                <div
                  className="mx-auto hidden h-10 w-px bg-line transition-colors duration-300 ease-cine group-hover:bg-accent md:block"
                  aria-hidden="true"
                />
                <div className="relative ml-10 border border-line bg-panel px-4 py-5 transition-colors duration-300 ease-cine group-hover:border-accent/50 md:mx-4 md:ml-4 md:text-center">
                  <p className="font-serif text-base leading-tight text-paper">
                    {project.name}
                  </p>
                  <p className="mono-eyebrow mt-2 text-paper-subtle">
                    {project.tech.join(" · ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* AI-assisted workflow */}
      <Reveal className="mt-16 border-t border-line md:mt-20">
        <div className="flex flex-col gap-4 py-8 md:flex-row md:items-baseline md:justify-between">
          <h3 className="text-h3 text-paper">AI-assisted development</h3>
          <p className="max-w-xl text-small text-paper-muted">
            AI tooling is part of my daily workflow — code generation,
            debugging, refactoring, and architecture planning.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 pb-2">
          {aiTools.map((tool) => (
            <span
              key={tool.name}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-muted"
            >
              {tool.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
