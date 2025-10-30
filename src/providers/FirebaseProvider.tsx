import { FirebaseContext } from "@/contexts/FirebaseContext";
import getFirebase from "@/utils/firebase";
import type { ReactNode } from "react";

export const FirebaseProvider = ({ children }: { children: ReactNode }) => {
  const firebase = getFirebase();
  return <FirebaseContext.Provider value={firebase}>{children}</FirebaseContext.Provider>;
};