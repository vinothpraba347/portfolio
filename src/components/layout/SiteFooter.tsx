import { personal } from "@/data/personal";
import { socials } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-site gap-6 px-5 py-10 md:grid-cols-3 md:items-end md:px-8">
        <div>
          <p className="font-mono text-[13px] font-medium uppercase tracking-[0.22em] text-paper">
            Vinoth Praba
          </p>
          <p className="mt-1 text-small text-paper-muted">
            {personal.descriptor} · {personal.location}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              {...(s.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="link-underline mono-eyebrow text-paper-muted transition-colors hover:text-paper"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="md:text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-subtle">
            © {year} · Set in Fraunces &amp; Inter
          </p>
        </div>
      </div>
    </footer>
  );
}
