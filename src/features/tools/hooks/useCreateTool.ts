import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ToolFormValues } from "@/schemas";
import { createTool } from "../api/toolApi";
import { useFirebase } from "@/hooks";
import { showToast } from "@/utils/toastMessages";

const QUERY_KEY = "tools";

/**
 * Hook that exposes a mutation to create a tool. It expects a Firestore `db` instance.
 * It invalidates `['tools']` query after success — adapt the query key to your app.
 */
export function useCreateTool() {
  const { db } = useFirebase();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: ToolFormValues) => {
      return await createTool(db, data);
    },
    onSuccess: () => {
      showToast("success", "create");
      qc.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
    onError: () => showToast("error", "generic"),
  });
}
