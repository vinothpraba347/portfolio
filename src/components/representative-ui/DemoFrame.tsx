import { type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface DemoFrameProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function DemoFrame({ label, children, className }: DemoFrameProps) {
  return (
    <div className={cn("border border-line bg-panel", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line bg-sunken px-4 py-2.5">
        <span className="mono-eyebrow truncate text-paper-muted">{label}</span>
        <span
          className="mono-eyebrow hidden text-paper-subtle sm:block"
          aria-hidden="true"
        >
          Interactive
        </span>
      </div>
      <div className="p-4 md:p-5">{children}</div>
      <div className="border-t border-line px-4 py-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper-subtle">
          Representative interface — recreated pattern, not a product screenshot
        </span>
      </div>
    </div>
  );
}
