"use client";

import { useRef, useEffect } from "react";
import { useChat } from "ai/react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, AlertCircle } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { SuggestedPrompts } from "@/components/chat/SuggestedPrompts";

export default function ChatPage() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading, error } =
    useChat({
      api: "/api/chat",
      initialMessages: [
        {
          id: "welcome",
          role: "assistant",
          content:
            "Hi! I'm Vinoth AI, an assistant trained on Vinoth's resume. Ask me about his experience, projects, skills, or anything you'd like to know!",
        },
      ],
    });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handlePromptSelect = (prompt: string) => {
    inputRef.current?.focus();
    handleInputChange({ target: { value: prompt } } as any);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        handleSubmit(e as any);
      }
    }
  };

  return (
    <PageTransition>
      <section className="relative mx-auto flex h-[calc(100vh-4rem)] max-w-3xl flex-col px-4 py-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Vinoth AI</h1>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-success opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-success" />
              </span>
              <span className="text-xs text-text-secondary">
                {isLoading ? "Typing..." : "Online · Ready to help"}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="glass flex-1 overflow-y-auto rounded-2xl p-4 md:p-6 no-scrollbar">
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {messages.map((message, i) => (
                <ChatMessage
                  key={message.id || i}
                  role={message.role as "user" | "assistant"}
                  content={message.content}
                />
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-secondary">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div className="glass rounded-2xl px-4 py-3">
                  <TypingIndicator />
                </div>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400"
              >
                <AlertCircle size={14} />
                <span>
                  Connection error. Make sure OPENAI_API_KEY is set in
                  .env.local
                </span>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {messages.length <= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4"
          >
            <p className="mb-2 text-xs font-mono text-text-secondary/50">
              Try asking:
            </p>
            <SuggestedPrompts onSelect={handlePromptSelect} />
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 flex items-end gap-2">
          <div className="glass flex flex-1 items-end rounded-2xl border border-white/10 px-4 py-2 focus-within:border-accent/30">
            <textarea
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Ask Vinoth AI anything..."
              rows={1}
              className="max-h-32 flex-1 resize-none bg-transparent py-1.5 text-sm text-text-primary placeholder:text-text-secondary/50 outline-none no-scrollbar"
              style={{
                height: "auto",
                minHeight: "24px",
              }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = "auto";
                target.style.height = Math.min(target.scrollHeight, 128) + "px";
              }}
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-secondary text-white transition-opacity disabled:opacity-30"
          >
            <Send size={16} />
          </motion.button>
        </form>
      </section>
    </PageTransition>
  );
}
