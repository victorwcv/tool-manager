import type { Tool } from "@/types";
import { create } from "zustand";

interface LoanListState {
  loanList: Tool[];
  addToLoanList: (tool: Tool) => void;
  removeFromLoanList: (toolId: string) => void;
}

export const useLoanList = create<LoanListState>((set) => ({
  loanList: [],
  addToLoanList: (tool) =>
    set((state) => ({
      loanList: state.loanList.find((t) => t.id === tool.id)
        ? state.loanList
        : [...state.loanList, tool],
    })),
  removeFromLoanList: (toolId) =>
    set((state) => ({
      loanList: state.loanList.filter((t) => t.id !== toolId),
    })),
}));
