"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { DemoFrame } from "./DemoFrame";

const targets = ["Unmapped", "Caregiver", "Service Date", "Hours", "Overtime"];

const fields = [
  { source: "vendor_file.payee_name", defaultTarget: "Caregiver" },
  { source: "vendor_file.svc_date", defaultTarget: "Service Date" },
  { source: "vendor_file.units", defaultTarget: "Hours" },
  { source: "vendor_file.ot_flag", defaultTarget: "Overtime" },
];

export function DynamicFormUI() {
  const [mapping, setMapping] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.source, f.defaultTarget])),
  );

  const mappedCount = Object.values(mapping).filter(
    (v) => v !== "Unmapped",
  ).length;

  return (
    <DemoFrame label="Timesheet UX · Vendor field mapping">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-paper">Import mapping</span>
        <span className="font-mono text-[10px] text-paper-subtle">
          {mappedCount}/{fields.length} fields mapped
        </span>
      </div>

      <div className="mt-3 space-y-2">
        {fields.map((field) => {
          const mapped = mapping[field.source] !== "Unmapped";
          return (
            <div
              key={field.source}
              className="flex items-center gap-2 border border-line bg-sunken px-3 py-2"
            >
              <span className="flex-1 truncate font-mono text-[10px] text-paper-muted">
                {field.source}
              </span>
              <ArrowRight
                size={10}
                className="shrink-0 text-paper-subtle"
                aria-hidden="true"
              />
              <select
                value={mapping[field.source]}
                onChange={(e) =>
                  setMapping((prev) => ({
                    ...prev,
                    [field.source]: e.target.value,
                  }))
                }
                aria-label={`Map ${field.source} to target field`}
                className={cn(
                  "border bg-panel px-2 py-1 font-mono text-[10px] outline-none transition-colors",
                  mapped
                    ? "border-accent/40 text-accent"
                    : "border-line text-paper-subtle",
                )}
              >
                {targets.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <motion.span
                initial={false}
                animate={{
                  scale: mapped ? 1 : 0,
                  opacity: mapped ? 1 : 0,
                }}
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success/10"
                aria-hidden="true"
              >
                <Check size={10} className="text-success" />
              </motion.span>
            </div>
          );
        })}
      </div>

      <p className="mt-3 font-mono text-[10px] text-paper-subtle">
        Dynamic field mapping adapts to each vendor file format
      </p>
    </DemoFrame>
  );
}
