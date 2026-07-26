"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const suggestedPrompts = [
  "Tell me about yourself",
  "Explain your experience",
  "Show React projects",
  "Explain Micro Frontends",
  "What technologies do you know?",
  "Tell me about your shared library",
  "Show achievements",
  "What problems have you solved?",
];

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

export function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestedPrompts.map((prompt, i) => (
        <motion.button
          key={prompt}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onSelect(prompt)}
          className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-text-secondary transition-all hover:border-accent/30 hover:bg-accent/5 hover:text-accent"
        >
          <Sparkles
            size={10}
            className="text-text-secondary/50 transition-colors group-hover:text-accent"
          />
          {prompt}
        </motion.button>
      ))}
    </div>
  );
}
