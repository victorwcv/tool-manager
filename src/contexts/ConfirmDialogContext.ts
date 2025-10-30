import { createContext, useContext } from "react";
import type { ConfirmDialogContextType } from "@/types";

// Creamos el contexto con valor undefined inicialmente
const ConfirmDialogContext = createContext<
  ConfirmDialogContextType | undefined
>(undefined);

// Hook personalizado para usar el contexto
export const useConfirmDialog = (): ConfirmDialogContextType => {
  const context = useContext(ConfirmDialogContext);

  if (context === undefined) {
    throw new Error(
      "useConfirmDialog debe ser usado dentro de un ConfirmDialogProvider"
    );
  }

  return context;
};

export default ConfirmDialogContext;
