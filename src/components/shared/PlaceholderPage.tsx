"use client";

import { motion } from "framer-motion";
import { Construction } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface PlaceholderPageProps {
  title: string;
  eyebrow: string;
  description: string;
}

export function PlaceholderPage({ title, eyebrow, description }: PlaceholderPageProps) {
  return (
    <PageTransition>
      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col items-center justify-center px-4 py-20 md:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-secondary/20">
            <Construction size={28} className="text-accent" />
          </div>
          <p className="text-sm text-text-secondary">
            This section is being built in an upcoming phase.
          </p>
        </motion.div>
      </section>
    </PageTransition>
  );
}
