import { cn } from "@/lib/utils/cn";

interface ChapterHeadingProps {
  number: string;
  title: string;
  className?: string;
}

export function ChapterHeading({
  number,
  title,
  className,
}: ChapterHeadingProps) {
  return (
    <div className={cn("border-t border-line pt-5", className)}>
      <p className="mono-eyebrow flex items-baseline gap-3 text-paper-subtle">
        <span className="font-serif text-2xl italic text-accent">{number}</span>
        <span>{title}</span>
      </p>
    </div>
  );
}
