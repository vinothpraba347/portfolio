import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  direction?: "right" | "up-right";
  className?: string;
}

export function ArrowLink({
  href,
  children,
  external = false,
  direction = "right",
  className,
}: ArrowLinkProps) {
  const Arrow = direction === "right" ? ArrowRight : ArrowUpRight;
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <Arrow
        size={14}
        aria-hidden="true"
        className="transition-transform duration-300 ease-cine group-hover:translate-x-1"
      />
    </>
  );
  const classes = cn(
    "group inline-flex items-center gap-2 text-small font-medium text-accent transition-colors hover:text-accent-hover",
    className,
  );

  if (external || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
