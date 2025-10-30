import { CustomBadgeFactory } from "@/components";
import type { ToolStatus } from "@/types";

const toolStatusData: Record<ToolStatus, { label: string; color: string }> = {
  available: { label: "Disponible", color: "bg-green-100 text-green-800" },
  "in-use": { label: "En uso", color: "bg-blue-100 text-blue-800" },
};

export const ToolBadge = CustomBadgeFactory(toolStatusData);
