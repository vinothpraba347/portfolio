"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { DemoFrame } from "./DemoFrame";

const stages = ["Intake", "Triage", "Matched"] as const;
type Stage = (typeof stages)[number];

interface ReferralCard {
  id: string;
  source: "Email" | "Fax" | "Form";
  note: string;
  stage: Stage;
}

const initialCards: ReferralCard[] = [
  {
    id: "RF-1042",
    source: "Fax",
    note: "New patient referral",
    stage: "Intake",
  },
  {
    id: "RF-1043",
    source: "Email",
    note: "Authorization attached",
    stage: "Intake",
  },
  {
    id: "RF-1038",
    source: "Form",
    note: "Family intake complete",
    stage: "Triage",
  },
  {
    id: "RF-1031",
    source: "Email",
    note: "Clinician assigned",
    stage: "Matched",
  },
];

export function KanbanUI() {
  const [cards, setCards] = useState(initialCards);

  const advance = (id: string) => {
    setCards((prev) =>
      prev.map((card) => {
        if (card.id !== id) return card;
        const idx = stages.indexOf(card.stage);
        return idx < stages.length - 1
          ? { ...card, stage: stages[idx + 1] }
          : card;
      }),
    );
  };

  return (
    <DemoFrame label="Referral UX · Stage board">
      <div className="grid grid-cols-3 gap-2">
        {stages.map((stage) => {
          const stageCards = cards.filter((c) => c.stage === stage);
          return (
            <div key={stage} className="border border-line bg-sunken p-2">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-paper-muted">
                  {stage}
                </span>
                <span className="bg-panel px-1.5 py-0.5 font-mono text-[10px] text-paper-subtle">
                  {stageCards.length}
                </span>
              </div>
              <div className="flex min-h-[7rem] flex-col gap-2">
                {stageCards.map((card) => (
                  <motion.button
                    key={card.id}
                    layout
                    layoutId={card.id}
                    type="button"
                    onClick={() => advance(card.id)}
                    aria-label={`Advance ${card.id} to next stage`}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className={cn(
                      "group w-full border border-line bg-panel p-2 text-left transition-colors hover:border-accent/40",
                      card.stage === "Matched" && "cursor-default",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-medium text-paper">
                        {card.id}
                      </span>
                      <span className="border border-line px-1.5 py-px font-mono text-[9px] text-paper-subtle">
                        {card.source}
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] leading-snug text-paper-muted">
                      {card.note}
                    </p>
                    {card.stage !== "Matched" && (
                      <span className="mt-1 flex items-center gap-0.5 font-mono text-[9px] text-accent opacity-0 transition-opacity group-hover:opacity-100">
                        Advance <ArrowRight size={8} />
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[10px] text-paper-subtle">
        Click a card to advance its stage · drag-and-drop in production
      </p>
    </DemoFrame>
  );
}
