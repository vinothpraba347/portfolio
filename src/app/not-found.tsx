import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-site flex-col justify-center px-5 py-20 md:px-8">
      <p className="mono-eyebrow text-paper-subtle">404</p>
      <h1 className="mt-6 font-serif text-display text-paper">
        This page doesn&rsquo;t <em className="italic text-accent">exist.</em>
      </h1>
      <p className="mt-6 max-w-md text-body-lg text-paper-muted">
        The page you&rsquo;re looking for was moved, renamed, or never
        published.
      </p>
      <Link
        href="/"
        className="group mono-eyebrow mt-10 inline-flex w-fit items-center gap-2 text-paper-muted transition-colors hover:text-paper"
      >
        <ArrowLeft
          size={12}
          aria-hidden="true"
          className="transition-transform duration-300 ease-cine group-hover:-translate-x-1"
        />
        Back to index
      </Link>
    </section>
  );
}
