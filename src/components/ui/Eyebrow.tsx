import { cn } from "@/lib/utils/cn";

interface EyebrowProps {
  children: React.ReactNode;
  index?: string;
  className?: string;
}

export function Eyebrow({ children, index, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "mono-eyebrow flex items-baseline gap-3 text-paper-subtle",
        className,
      )}
    >
      {index && <span className="text-accent">{index}</span>}
      <span>{children}</span>
    </p>
  );
}
