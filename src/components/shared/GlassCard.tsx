"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "accent" | "secondary" | "none";
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = "none",
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onClick={onClick}
      className={cn(
        "glass rounded-2xl p-6 relative overflow-hidden",
        glow === "accent" && "glow-accent",
        glow === "secondary" && "glow-secondary",
        hover && "cursor-pointer transition-shadow duration-300 hover:glow-accent",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
