import { cn } from "@/lib/utils/cn";

interface PullQuoteProps {
  children: React.ReactNode;
  className?: string;
}

export function PullQuote({ children, className }: PullQuoteProps) {
  return (
    <blockquote
      className={cn(
        "border-l-2 border-accent pl-5 font-serif text-h3 italic leading-snug text-paper md:pl-7",
        className,
      )}
    >
      {children}
    </blockquote>
  );
}
