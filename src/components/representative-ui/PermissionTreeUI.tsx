"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { DemoFrame } from "./DemoFrame";

type Role = "Admin" | "Supervisor" | "Viewer";

const roles: Role[] = ["Admin", "Supervisor", "Viewer"];

const modules = [
  { name: "Agencies", actions: ["View", "Edit", "Manage"] },
  { name: "Users", actions: ["View", "Edit", "Manage"] },
  { name: "Security", actions: ["View", "Edit"] },
  { name: "Audit Log", actions: ["View", "Export"] },
] as const;

type ModuleName = (typeof modules)[number]["name"];

const roleDefaults: Record<Role, Record<ModuleName, string[]>> = {
  Admin: {
    Agencies: ["View", "Edit", "Manage"],
    Users: ["View", "Edit", "Manage"],
    Security: ["View", "Edit"],
    "Audit Log": ["View", "Export"],
  },
  Supervisor: {
    Agencies: ["View", "Edit"],
    Users: ["View", "Edit"],
    Security: ["View"],
    "Audit Log": ["View"],
  },
  Viewer: {
    Agencies: ["View"],
    Users: ["View"],
    Security: ["View"],
    "Audit Log": ["View"],
  },
};

const totalPermissions = modules.reduce((n, m) => n + m.actions.length, 0);

export function PermissionTreeUI() {
  const [role, setRole] = useState<Role>("Supervisor");
  const [overrides, setOverrides] = useState<
    Record<Role, Record<ModuleName, string[]>>
  >(() => structuredClone(roleDefaults));

  const enabledCount = useMemo(
    () => Object.values(overrides[role]).flat().length,
    [overrides, role],
  );

  const toggle = (module: ModuleName, action: string) => {
    setOverrides((prev) => {
      const current = prev[role][module];
      const next = current.includes(action)
        ? current.filter((a) => a !== action)
        : [...current, action];
      return {
        ...prev,
        [role]: { ...prev[role], [module]: next },
      };
    });
  };

  return (
    <DemoFrame label="Identity Admin · RBAC">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 border border-line bg-sunken p-1">
          {roles.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              aria-pressed={role === r}
              className={cn(
                "px-3 py-1.5 text-xs font-medium transition-colors",
                role === r
                  ? "bg-panel text-paper"
                  : "text-paper-muted hover:text-paper",
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-paper-subtle">
          {enabledCount}/{totalPermissions} permissions
        </span>
      </div>

      <div className="mt-4 divide-y divide-line">
        {modules.map((mod) => (
          <div
            key={mod.name}
            className="flex flex-wrap items-center justify-between gap-2 py-2.5"
          >
            <span className="text-xs font-medium text-paper">{mod.name}</span>
            <div className="flex gap-1.5">
              {mod.actions.map((action) => {
                const enabled = overrides[role][mod.name].includes(action);
                return (
                  <motion.button
                    key={action}
                    type="button"
                    aria-pressed={enabled}
                    onClick={() => toggle(mod.name, action)}
                    whileTap={{ scale: 0.94 }}
                    className={cn(
                      "border px-2.5 py-1 font-mono text-[10px] transition-colors",
                      enabled
                        ? "border-accent/40 bg-accent-soft text-accent"
                        : "border-line bg-panel text-paper-subtle hover:border-paper/25 hover:text-paper-muted",
                    )}
                  >
                    {action}
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[10px] text-paper-subtle">
        Role-based access · product-level overrides · audit logged
      </p>
    </DemoFrame>
  );
}
