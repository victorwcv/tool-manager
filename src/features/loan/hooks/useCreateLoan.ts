import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createLoan } from "@/features/loan/api/loanApi";
import { uploadSignature } from "@/features/loan/utils/uploadSignature";
import { buildVoucherPdf } from "@/features/loan/utils/voucherPdf";
import { toast } from "sonner";
import { useFirebase } from "@/hooks";
import type { LoanFormValues } from "../schemas/loanFormSchema";
import type { Tool } from "@/types";
import { showToast } from "@/utils/toastMessages";

const QUERY_KEY = "loans";

export const useCreateLoan = () => {
  const qc = useQueryClient();
  const { db, storage } = useFirebase();

  return useMutation({
    mutationFn: async (
      data: LoanFormValues & { toolName: string, tool: Tool }
    ) => {
      // 1. Subir firma
      const signatureUrl = await uploadSignature(storage, data.signature);
      // 2. Crear loan
      const { voucherId } = await createLoan(db, { ...data, signatureUrl });
      // 3. Generar PDF
      buildVoucherPdf({
        voucherId,
        toolName: data.toolName,
        borrower: data.borrowerName,
        dueDate: new Date(Date.now() + data.days * 24 * 60 * 60 * 1000),
      });
      return voucherId;
    },
    onSuccess: () => {
      showToast("success", "create");
      qc.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
    onError: (e) => toast.error(e.message),
  });
};


// export const useCreateLoan = () => {
//   const qc = useQueryClient();
//   const { db } = useFirebase();
//   return useMutation({
//     mutationFn: (loan: Parameters<typeof createLoan>[1]) => createLoan(db, loan),
//     onSuccess: () => qc.invalidateQueries({ queryKey: [QUERY_KEY] }),
//   });
// };