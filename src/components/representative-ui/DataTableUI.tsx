"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { DemoFrame } from "./DemoFrame";

type Status = "Authorized" | "Pending" | "Eligible";

const filters = ["All", "Authorized", "Pending", "Eligible"] as const;

const rows: { id: string; member: string; service: string; status: Status }[] =
  [
    {
      id: "MBR-2041",
      member: "A. Reyes",
      service: "Home care",
      status: "Authorized",
    },
    {
      id: "MBR-2044",
      member: "J. Okafor",
      service: "Respite",
      status: "Pending",
    },
    {
      id: "MBR-2019",
      member: "S. Tan",
      service: "Home care",
      status: "Eligible",
    },
    {
      id: "MBR-2052",
      member: "M. Hale",
      service: "Day program",
      status: "Authorized",
    },
    {
      id: "MBR-2027",
      member: "R. Cole",
      service: "Home care",
      status: "Pending",
    },
    {
      id: "MBR-2008",
      member: "L. Iyer",
      service: "Respite",
      status: "Eligible",
    },
  ];

const statusStyles: Record<Status, string> = {
  Authorized: "border-success/40 bg-success/10 text-success",
  Pending: "border-amber-400/40 bg-amber-400/10 text-amber-300",
  Eligible: "border-accent/40 bg-accent-soft text-accent",
};

export function DataTableUI() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible =
    filter === "All" ? rows : rows.filter((r) => r.status === filter);

  return (
    <DemoFrame label="Member Service · Eligibility view">
      <div className="flex gap-1.5" role="group" aria-label="Filter members">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              "border px-2.5 py-1 font-mono text-[10px] transition-colors",
              filter === f
                ? "border-paper bg-paper text-coal"
                : "border-line bg-panel text-paper-muted hover:text-paper",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-3 overflow-hidden border border-line">
        <div className="grid grid-cols-[1fr_1.2fr_1fr] gap-2 border-b border-line bg-sunken px-3 py-1.5">
          <span className="font-mono text-[9px] uppercase tracking-wider text-paper-subtle">
            Member
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-paper-subtle">
            Service
          </span>
          <span className="text-right font-mono text-[9px] uppercase tracking-wider text-paper-subtle">
            Status
          </span>
        </div>
        <div className="divide-y divide-line">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((row) => (
              <motion.div
                key={row.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-[1fr_1.2fr_1fr] items-center gap-2 px-3 py-2"
              >
                <div>
                  <span className="block font-mono text-[10px] font-medium text-paper">
                    {row.member}
                  </span>
                  <span className="font-mono text-[9px] text-paper-subtle">
                    {row.id}
                  </span>
                </div>
                <span className="text-[10px] text-paper-muted">
                  {row.service}
                </span>
                <span
                  className={cn(
                    "justify-self-end border px-2 py-0.5 font-mono text-[9px]",
                    statusStyles[row.status],
                  )}
                >
                  {row.status}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-3 font-mono text-[10px] text-paper-subtle">
        Saved views · eligibility verification · authorization status
      </p>
    </DemoFrame>
  );
}
