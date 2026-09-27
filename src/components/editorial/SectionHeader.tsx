"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface SectionHeaderProps {
  eyebrow: string;
  index?: string;
  title: React.ReactNode;
  lede?: string;
  className?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeader({
  eyebrow,
  index,
  title,
  lede,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("border-t border-line pt-6", className)}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease }}
      >
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, delay: 0.06, ease }}
        className="mt-6 max-w-3xl text-h1 text-paper"
      >
        {title}
      </motion.h2>
      {lede && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.12, ease }}
          className="mt-5 max-w-prose text-body-lg text-paper-muted"
        >
          {lede}
        </motion.p>
      )}
    </div>
  );
}
