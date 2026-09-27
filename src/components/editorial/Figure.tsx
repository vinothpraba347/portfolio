import { cn } from "@/lib/utils/cn";

interface FigureProps {
  children: React.ReactNode;
  caption?: string;
  className?: string;
}

export function Figure({ children, caption, className }: FigureProps) {
  return (
    <figure className={cn(className)}>
      {children}
      {caption && (
        <figcaption className="mt-3 flex items-baseline gap-2">
          <span className="font-serif italic text-accent" aria-hidden="true">
            fig.
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper-subtle">
            {caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
