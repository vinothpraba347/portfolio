"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { navLinks } from "@/data/site";
import { personal } from "@/data/personal";

export function Masthead() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    !href.includes("#") &&
    (pathname === href || pathname.startsWith(`${href}/`));

  const linkClass = (href: string) =>
    cn(
      "mono-eyebrow transition-colors",
      isActive(href) ? "text-accent" : "text-paper-muted hover:text-paper",
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-coal/85 backdrop-blur-md transition-colors",
        scrolled || mobileOpen
          ? "border-b border-line"
          : "border-b border-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-site items-center justify-between px-5 md:px-8"
      >
        <Link
          href="/"
          className="font-mono text-[13px] font-medium uppercase tracking-[0.22em] text-paper"
        >
          Vinoth&nbsp;Praba
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={personal.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mono-eyebrow inline-flex items-center gap-1.5 border border-accent/50 px-4 py-2 text-accent transition-colors hover:bg-accent hover:text-coal"
          >
            Resume
            <ArrowUpRight size={11} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="p-2 text-paper-muted transition-colors hover:text-paper md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-coal px-5 pb-8 pt-4 md:hidden"
        >
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-baseline gap-4 border-b border-line py-5"
            >
              <span className="font-serif text-sm italic text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-3xl text-paper transition-colors group-hover:text-accent">
                {link.label}
              </span>
            </Link>
          ))}
          <a
            href={personal.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mono-eyebrow mt-6 flex items-center justify-center gap-2 border border-accent/50 px-4 py-4 text-accent"
          >
            Resume
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
