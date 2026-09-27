import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/editorial/Reveal";
import { personal } from "@/data/personal";
import { socials } from "@/data/site";

export function ContactClose() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-site scroll-mt-16 px-5 py-24 md:px-8 md:py-36"
    >
      <div className="border-t border-line pt-6">
        <Eyebrow index="07">Contact</Eyebrow>

        <Reveal delay={0.05}>
          <h2 className="mt-10 max-w-5xl font-serif text-display text-paper">
            Have a product{" "}
            <em className="italic text-paper-muted">worth building?</em>
          </h2>
          <p className="mt-3 font-serif text-display italic text-accent">
            Let&rsquo;s talk.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href={`mailto:${personal.email}`}
            className="link-underline mt-14 inline-block break-all font-serif text-h2 text-paper transition-colors hover:text-accent"
          >
            {personal.email}
          </a>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {socials
              .filter((s) => s.label !== "Email")
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mono-eyebrow text-paper-muted transition-colors hover:text-paper"
                >
                  {s.label} ↗
                </a>
              ))}
            <a
              href={personal.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mono-eyebrow text-paper-muted transition-colors hover:text-paper"
            >
              Resume ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
