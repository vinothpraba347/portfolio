"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Check } from "lucide-react";

const bootMessages = [
  "Initializing Vinoth AI...",
  "Loading Projects...",
  "Loading Skills...",
  "Connecting Neural Network...",
  "Portfolio Ready.",
];

export function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 8 + 2;
        if (next >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return next;
      });
    }, 80);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    const messageIndex = Math.min(
      Math.floor((progress / 100) * bootMessages.length),
      bootMessages.length - 1
    );
    setCurrentMessage(messageIndex);
  }, [progress]);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setIsDone(true);
        setTimeout(onComplete, 600);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  const barWidth = Math.min(progress, 100);
  const filledBlocks = Math.floor((barWidth / 100) * 15);
  const emptyBlocks = 15 - filledBlocks;
  const progressBar = "█".repeat(filledBlocks) + "░".repeat(emptyBlocks);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-bg"
        >
          <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 w-full max-w-lg px-6"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary">
                <Terminal size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">
                  Vinoth<span className="text-accent">.AI</span> OS
                </h1>
                <p className="text-xs font-mono text-text-secondary">v1.0.0</p>
              </div>
            </div>

            <div className="glass rounded-xl p-6 font-mono text-sm">
              <div className="space-y-2">
                {bootMessages.slice(0, currentMessage + 1).map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2"
                  >
                    {i < currentMessage ? (
                      <Check size={14} className="text-accent-success shrink-0" />
                    ) : i === currentMessage && progress < 100 ? (
                      <span className="text-accent shrink-0">▸</span>
                    ) : (
                      <Check size={14} className="text-accent-success shrink-0" />
                    )}
                    <span
                      className={
                        i === currentMessage && progress < 100
                          ? "text-text-primary"
                          : "text-text-secondary"
                      }
                    >
                      {msg}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span>Loading</span>
                  <span>{Math.floor(barWidth)}%</span>
                </div>
                <div className="mt-2 text-accent text-sm tracking-tighter">
                  [{progressBar}]
                </div>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-center text-xs font-mono text-text-secondary/50"
            >
              © 2024 Vinoth P · AI-Powered Portfolio
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
