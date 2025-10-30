import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTool } from "../api/toolApi";
import { useFirebase } from "@/hooks";
import { showToast } from "@/utils/toastMessages";
import { useConfirmDialog } from "@/contexts";

const QUERY_KEY = "tools";

/**
 * Hook that exposes a mutation to create a tool. It expects a Firestore `db` instance.
 * It invalidates `['tools']` query after success — adapt the query key to your app.
 */
export function useDeleteTool() {
  const { db } = useFirebase();
  const qc = useQueryClient();
  const { showConfirm, setLoading, hideConfirm } = useConfirmDialog();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await deleteTool(db, id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEY] });
      hideConfirm();
      showToast("success", "delete");
    },
    onError: () => {
      setLoading(false);
      showToast("error", "generic");
    },
  });

  return { deleteMutation, showConfirm, setLoading };
}
