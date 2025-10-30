// ToolTable.tsx
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";
import { DataTable } from "@/components/DataTable";
import { getToolColumns } from "./ToolColumns";
import type { Tool } from "@/types";
import { useDeleteTool } from "../hooks/useDeleteTool";
import { useLoanList } from "@/stores/loanList";

interface Props {
  data: Tool[];
}

export const ToolTable: React.FC<Props> = ({ data }) => {
  const { deleteMutation, showConfirm, setLoading } = useDeleteTool();
  const addTool = useLoanList((state) => state.addToLoanList);
  const loanList = useLoanList((state) => state.loanList);

  async function handleDelete(tool: Tool) {
    const confirmed = await showConfirm({
      title: "Eliminar herramienta",
      message: `¿Está seguro de eliminar la herramienta?\n\nNombre: ${tool.name}\nID: ${tool.id}\n\nEsta acción no se puede deshacer.`,
    });
    if (confirmed) {
      setLoading(true);
      deleteMutation.mutate(tool.id);
    }
  }



  const columns = getToolColumns(handleDelete, loanList , addTool);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return <DataTable table={table} />;
};
