import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/editorial/Reveal";
import { personal } from "@/data/personal";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

const facts: [string, string][] = [
  ["Currently", `${experience.role} at ${experience.company}`],
  ["Based in", personal.location],
  ["Education", `${education.degree} · ${education.institution}`],
];

export function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-site scroll-mt-16 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="border-t border-line pt-6">
        <Eyebrow index="06">About</Eyebrow>

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-10">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 className="text-h1 text-paper">
              The person behind the systems.
            </h2>
          </Reveal>

          <Reveal
            delay={0.1}
            className="col-span-12 lg:col-span-7 lg:col-start-6"
          >
            <p className="text-body-lg leading-relaxed text-paper-muted">
              {personal.summary}
            </p>
            <p className="mt-5 max-w-prose text-body leading-relaxed text-paper-muted">
              I care about the parts of frontend work that are easy to skip —
              accessible markup, predictable state, clean component boundaries —
              because enterprise products live or die by them.
            </p>
            <p className="mt-5 max-w-prose text-body leading-relaxed text-paper-muted">
              Off the keyboard, I play poker — which probably explains my
              patience with complex decision trees.
            </p>

            <dl className="mt-10">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-4 last:border-b"
                >
                  <dt className="mono-eyebrow self-center text-paper-subtle">
                    {label}
                  </dt>
                  <dd className="text-small text-paper">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
