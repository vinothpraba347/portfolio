"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Home, AlertTriangle } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { MagneticButton } from "@/components/shared/MagneticButton";

export default function NotFound() {
  const router = useRouter();

  return (
    <PageTransition>
      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-secondary/20"
        >
          <AlertTriangle size={28} className="text-accent" />
        </motion.div>

        <h1 className="text-6xl font-bold tracking-tighter">404</h1>
        <p className="mt-4 text-lg text-text-secondary">
          This page doesn't exist in the Vinoth AI OS.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <MagneticButton onClick={() => router.push("/")}>
            <Home size={16} className="mr-2" />
            Return Home
          </MagneticButton>
        </motion.div>
      </section>
    </PageTransition>
  );
}
