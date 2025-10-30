import type { FirebaseCtx } from "@/utils/firebase";
import { createContext } from "react";

export const FirebaseContext = createContext<FirebaseCtx | undefined>(
  undefined
);
