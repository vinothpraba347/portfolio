"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  MessageSquare,
  FolderGit2,
  Network,
  GitBranch,
  Bot,
  Boxes,
  Library,
  Github,
  FileText,
  Mail,
  Linkedin,
  Search,
  CornerDownLeft,
  Command,
} from "lucide-react";
import { useCommandPalette } from "@/store/command-palette-store";
import { resumeData } from "@/lib/ai/resume-data";
import { cn } from "@/lib/utils/cn";

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Home,
  MessageSquare,
  FolderGit2,
  Network,
  GitBranch,
  Bot,
  Boxes,
  Library,
  Github,
  FileText,
  Mail,
};

interface CommandEntry {
  id: string;
  label: string;
  group: string;
  href?: string;
  url?: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = useMemo<CommandEntry[]>(() => {
    const navCommands: CommandEntry[] = resumeData.navLinks.map((link) => ({
      id: link.href,
      label: link.label,
      group: "Navigation",
      href: link.href,
      icon: iconMap[link.icon] ?? Home,
    }));

    const externalCommands: CommandEntry[] = [
      {
        id: "linkedin",
        label: "LinkedIn",
        group: "External",
        url: resumeData.linkedin,
        icon: Linkedin,
      },
      {
        id: "github",
        label: "GitHub",
        group: "External",
        url: resumeData.github,
        icon: Github,
      },
      {
        id: "email",
        label: "Email",
        group: "External",
        url: `mailto:${resumeData.email}`,
        icon: Mail,
      },
    ];

    return [...navCommands, ...externalCommands];
  }, []);

  const filtered = useMemo(() => {
    if (!query) return commands;
    return commands.filter((cmd) =>
      cmd.label.toLowerCase().includes(query.toLowerCase())
    );
  }, [commands, query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        useCommandPalette.getState().toggle();
      }
      if (e.key === "Escape") {
        close();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [close]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const handleSelect = (cmd: CommandEntry) => {
    close();
    if (cmd.href) {
      router.push(cmd.href);
    } else if (cmd.url) {
      window.open(cmd.url, "_blank");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex]);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong relative w-full max-w-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-white/5 px-4 py-3">
              <Search className="text-text-secondary" size={18} />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-secondary outline-none"
              />
              <kbd className="flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-xs text-text-secondary">
                <Command size={10} /> K
              </kbd>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-text-secondary">
                  No commands found
                </div>
              ) : (
                filtered.map((cmd, index) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => handleSelect(cmd)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                        selectedIndex === index
                          ? "bg-accent/10 text-accent"
                          : "text-text-secondary hover:text-text-primary"
                      )}
                    >
                      <Icon size={16} className="shrink-0" />
                      <span className="flex-1 text-sm">{cmd.label}</span>
                      <span className="text-xs text-text-secondary/50">{cmd.group}</span>
                      {selectedIndex === index && (
                        <CornerDownLeft size={14} className="text-accent" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/5 px-4 py-2.5 text-xs text-text-secondary">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="rounded bg-white/5 px-1.5 py-0.5">↑↓</kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded bg-white/5 px-1.5 py-0.5">↵</kbd>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded bg-white/5 px-1.5 py-0.5">esc</kbd>
                  Close
                </span>
              </div>
              <span className="font-mono">Vinoth AI OS</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
