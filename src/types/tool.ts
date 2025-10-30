// --- Shared Types ---
export type ToolType = "stock" | "unique";

export type ToolStatus = "available" | "in-use";

type FirestoreDate = Date | string;

// --- Base ---
export interface BaseTool {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string | null;
  location?: string;
  status: ToolStatus;
  type: ToolType;
  createdAt: FirestoreDate;
  updatedAt?: FirestoreDate;
  inLoanList?: boolean;
}

// --- Stock Tool ---
export interface StockTool extends BaseTool {
  type: "stock";
  stock: number; // cantidad total
  serialNumber?: string | null;
}

// --- Unique Tool ---
export interface UniqueTool extends BaseTool {
  type: "unique";
  stock?: number | null;
  serialNumber: string;
}

// --- Union ---
export type Tool = StockTool | UniqueTool;
