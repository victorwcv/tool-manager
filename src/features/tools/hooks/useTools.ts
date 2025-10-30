import { useFirebase } from "@/hooks";
import type { Tool } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { allTools } from "../api/toolApi";

const QUERY_KEY = "tools";

export function useTools() {
  const { db } = useFirebase();

  return useQuery<Tool[]>({
    queryKey: [QUERY_KEY],
    queryFn:  () => allTools(db),
  });
}
