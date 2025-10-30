import { useContext } from "react";
import { FirebaseContext } from "@/contexts/FirebaseContext";
import type { FirebaseCtx } from "@/types/firebase";

export const useFirebase = (): FirebaseCtx => {
  const ctx = useContext(FirebaseContext);
  if (!ctx) throw new Error("useFirebase must be used inside FirebaseProvider");
  return ctx;
};