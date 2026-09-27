"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MaskedLines } from "@/components/cinematic/MaskedLines";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";

const ease = [0.22, 1, 0.36, 1] as const;

const stack = ["React", "Next.js", "TypeScript", "Product Engineering"];

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col">
      {/* Frame edges — faint vertical rules like a film grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden w-full max-w-site grid-cols-12 gap-x-6 px-8 lg:grid"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="col-span-1 border-l border-line/40 last:border-r"
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-site flex-1 flex-col px-5 pb-6 pt-8 md:px-8">
        {/* 1 — Metadata strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-4"
        >
          <p className="mono-eyebrow text-paper-muted">
            {personal.title} — Frontend Systems
          </p>
          <p className="mono-eyebrow text-paper-subtle">{personal.location}</p>
        </motion.div>

        {/* 2 — Name lockup */}
        <h1 className="mt-auto pt-14 font-sans font-semibold uppercase leading-[0.92] tracking-[-0.03em] md:pt-20">
          <MaskedLines
            delay={0.2}
            stagger={0.11}
            lines={[
              <span
                key="a"
                className="block text-[clamp(3.4rem,12.5vw,10.5rem)]"
              >
                Vinoth
              </span>,
              <span
                key="b"
                className="block text-[clamp(3.4rem,12.5vw,10.5rem)]"
              >
                Praba<span className="text-accent">.</span>
              </span>,
            ]}
          />
        </h1>

        {/* 3 — Positioning + stack */}
        <div className="mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8 md:mt-14">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
            className="col-span-12 max-w-md font-serif text-h2 italic leading-snug text-paper-muted lg:col-span-6"
          >
            I build enterprise frontends
            <br />
            for software that{" "}
            <em className="not-italic text-paper">
              can&rsquo;t afford to break
            </em>
            .
          </motion.p>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="col-span-12 flex flex-wrap gap-x-5 gap-y-2 lg:col-span-6 lg:justify-end"
          >
            {stack.map((item) => (
              <li
                key={item}
                className="mono-eyebrow flex items-center gap-2 text-paper-muted"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1 w-1 bg-accent"
                />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* 4 — Work index + scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-12 border-t border-line pt-4 md:mt-16"
        >
          <nav
            aria-label="Selected work"
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            <span className="mono-eyebrow flex items-center gap-2 text-paper-subtle">
              <ArrowDown size={11} aria-hidden="true" />
              Selected work
            </span>
            {projects.map((p, i) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="group flex items-baseline gap-2"
              >
                <span className="font-serif text-sm italic text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mono-eyebrow text-paper-muted transition-colors group-hover:text-paper">
                  {p.name}
                </span>
              </Link>
            ))}
            <a
              href={personal.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-eyebrow ml-auto inline-flex items-center gap-1.5 text-paper-muted transition-colors hover:text-paper"
            >
              <span className="link-underline">Resume</span>
              <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
