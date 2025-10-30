export interface ConfirmDialogData {
  title?: string;
  message: string | React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
}

export interface ConfirmDialogContextType {
  showConfirm: (data: ConfirmDialogData) => Promise<boolean>;
  hideConfirm: () => void;
  setLoading: (loading: boolean) => void;
  isOpen: boolean;
  isLoading: boolean;
}