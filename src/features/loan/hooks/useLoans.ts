import { useQuery } from "@tanstack/react-query";
import { subscribeLoans } from "../api/loanApi";
import type { Loan } from "@/types";
import { useFirebase } from "@/hooks";

const QUERY_KEY = "loans";

export const useLoans = () => {
  const { db } = useFirebase();
  return useQuery<Loan[]>({
    queryKey: [QUERY_KEY],
    queryFn: () =>
      new Promise<Loan[]>(resolve => {
        const unsub = subscribeLoans(db, resolve);
        return () => unsub();
      }),
  });
};