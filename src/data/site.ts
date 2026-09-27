import { personal } from "./personal";

export const site = {
  url: "https://vinoth-ai.vercel.app",
  name: "Vinoth Praba",
  description:
    "Frontend systems engineer building complex product interfaces with React, Next.js, and TypeScript. Selected work spans enterprise healthcare portals, referral pipelines, and payroll tooling.",
} as const;

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/#engineering", label: "Engineering" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export const socials = [
  { label: "Email", href: `mailto:${personal.email}`, external: false },
  { label: "LinkedIn", href: personal.linkedin, external: true },
  { label: "GitHub", href: personal.github, external: true },
] as const;
