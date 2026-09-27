import { type ComponentType } from "react";
import { PermissionTreeUI } from "./PermissionTreeUI";
import { DataTableUI } from "./DataTableUI";
import { KanbanUI } from "./KanbanUI";
import { DynamicFormUI } from "./DynamicFormUI";

export const representativeUI: Record<string, ComponentType> = {
  "identity-admin-portals": PermissionTreeUI,
  "member-service-ux": DataTableUI,
  "referral-ux-service": KanbanUI,
  "timesheet-ux-service": DynamicFormUI,
};
