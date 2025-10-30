import { ConfirmDialog } from "@/components";
import ConfirmDialogContext from "@/contexts/ConfirmDialogContext";
import type { ConfirmDialogData } from "@/types";
import { useCallback, useState } from "react";

interface ConfirmDialogProviderProps {
  children: React.ReactNode;
}

const ConfirmDialogProvider: React.FC<ConfirmDialogProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [dialogData, setDialogData] = useState<ConfirmDialogData | null>(null);
  const [resolvePromise, setResolvePromise] = useState<
    ((value: boolean) => void) | null
  >(null);

  const showConfirm = useCallback(
    (data: ConfirmDialogData): Promise<boolean> => {
      setDialogData(data);
      setIsOpen(true);
      setIsLoading(false);

      return new Promise<boolean>((resolve) => {
        setResolvePromise(() => resolve);
      });
    },
    []
  );

  const hideConfirm = useCallback(() => {
    setIsOpen(false);
    setIsLoading(false);
    setDialogData(null);
    if (resolvePromise) {
      resolvePromise(false);
      setResolvePromise(null);
    }
  }, [resolvePromise]);

  const setLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const handleConfirm = useCallback(() => {
    // No cerramos inmediatamente, esperamos a que se complete la acción
    if (resolvePromise) {
      resolvePromise(true);
      setResolvePromise(null);
      // El modal se cerrará cuando el usuario llame a hideConfirm o setLoading(false)
    }
  }, [resolvePromise]);

  const handleCancel = useCallback(() => {
    // Solo permitir cancelar si no está cargando
    if (!isLoading) {
      hideConfirm();
    }
  }, [hideConfirm, isLoading]);

  const contextValue = {
    showConfirm,
    hideConfirm,
    setLoading,
    isOpen,
    isLoading,
  };

  return (
    <ConfirmDialogContext.Provider value={contextValue}>
      {children}
      <ConfirmDialog
        isOpen={isOpen}
        isLoading={isLoading}
        data={dialogData}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </ConfirmDialogContext.Provider>
  );
};

export default ConfirmDialogProvider;
