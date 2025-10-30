import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import type { ConfirmDialogData } from "@/types";

import { AlertCircle, AlertTriangle, Info, Loader2 } from "lucide-react";

interface Props {
  isOpen: boolean;
  isLoading: boolean;
  data: ConfirmDialogData | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const modalIcons = {
  danger: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

export const ConfirmDialog: React.FC<Props> = ({
  isOpen,
  isLoading,
  data,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen || !data) return null;

  const {
    title = "Confirmar",
    message,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    variant = "info",
  } = data;

  const Icon = modalIcons[variant];

  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            <div className="flex items-center gap-2">
              <Icon size={20} />
              <span>{title}</span>
            </div>
          </AlertDialogTitle>
          <AlertDialogDescription className="whitespace-pre-line">
            {message}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel} disabled={isLoading}>
            {cancelText}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isLoading}
            className="min-w-[100px]"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
