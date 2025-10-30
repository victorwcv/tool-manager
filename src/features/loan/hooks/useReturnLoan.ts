import { useMutation, useQueryClient } from "@tanstack/react-query";
import { returnLoan, getLoanByVoucher } from "@/features/loan";
import { toast } from "sonner";
import { useFirebase } from "@/hooks";

const QUERY_KEY = "loans";

export const useReturnLoan = () => {
  const qc = useQueryClient();
  const { db } = useFirebase();

  return useMutation({
    mutationFn: async (voucherId: string) => {
      const loan = await getLoanByVoucher(db, voucherId);
      if (!loan) throw new Error("Voucher no existe");
      if (loan.backAt) throw new Error("Ya fue devuelto");
      await returnLoan(db, loan.id!);
      return loan;
    },
    onSuccess: () => {
      toast.success("Herramienta devuelta, gracias!");
      qc.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
    onError: (e: Error) => toast.error(e.message),
  });
};

// export const useReturnLoan = () => {
//   const qc = useQueryClient();
//   const { db } = useFirebase();
//   return useMutation({
//     mutationFn: (id: string) => returnLoan(db, id),
//     onSuccess: () => qc.invalidateQueries({ queryKey: [QUERY_KEY] }),
//   });
// };