import { cn } from "@/lib/utils/cn";

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
