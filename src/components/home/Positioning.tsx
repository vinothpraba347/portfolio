import { Reveal } from "@/components/editorial/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

const builds = [
  "Production web applications",
  "Frontend architecture & reusable component systems",
  "Complex, data-heavy interfaces",
  "Enterprise healthcare portals",
  "Scalable React / Next.js systems",
  "AI-assisted engineering workflows",
];

export function Positioning() {
  return (
    <section className="mx-auto w-full max-w-site px-5 py-20 md:px-8 md:py-28">
      <Eyebrow index="02">Positioning</Eyebrow>

      <Reveal>
        <p className="mt-10 max-w-4xl font-serif text-display leading-[1.05] text-paper">
          Software engineer building{" "}
          <em className="italic text-accent">production-grade</em> product
          interfaces — the kind where data integrity, access control, and
          reliability are the product.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-12 gap-x-6 md:mt-20">
        <ul className="col-span-12 lg:col-span-10 lg:col-start-2">
          {builds.map((item, i) => (
            <Reveal key={item} delay={i * 0.04}>
              <li className="flex items-baseline gap-5 border-t border-line py-5 last:border-b md:py-6">
                <span
                  aria-hidden="true"
                  className="mono-eyebrow text-paper-subtle"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-h2 text-paper">{item}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
