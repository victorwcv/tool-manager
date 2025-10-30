import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Plus } from "lucide-react";
import { ToolBadge } from "./ToolBadge";
import type { Tool } from "@/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const getToolColumns = (
  handleDelete: (tool: Tool) => void,
  loanList: Tool[],
  addTool: (tool: Tool) => void
): ColumnDef<Tool>[] => [
  {
    accessorKey: "Prestar",
    enableSorting: false,
    enableHiding: false,
    cell: ({ row }) => {
      const tool = row.original;
      const isInLoanList = (toolId: string) =>
        loanList.some((item) => item.id === toolId);

      return (
        <Button
          variant="ghost"
          onClick={() => addTool(tool)}
          disabled={isInLoanList(tool.id)}
        >
          <Plus />
        </Button>
      );
    },
  },
  {
    accessorKey: "name",
    header: "Nombre",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <img
          src={row.original.imageUrl || "/item-placeholder.jpeg"}
          alt={row.original.name}
          className="w-10 h-10 object-cover rounded"
        />
        <span>{row.original.name}</span>
      </div>
    ),
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => (
      <span
        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
          row.original.type === "unique"
            ? "bg-violet-100 text-violet-800"
            : "bg-zinc-100 text-zinc-800"
        }`}
      >
        {row.original.type === "unique" ? "Único" : "Múltiple"}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Estado",
    cell: ({ row }) => <ToolBadge status={row.original.status} />,
  },
  {
    id: "stockOrSerial",
    header: "Stock / Serie",
    cell: ({ row }) =>
      row.original.type === "stock" ? (
        <span className="text-xs">{row.original.stock}</span>
      ) : (
        <span className="text-xs">{row.original.serialNumber}</span>
      ),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const tool = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => console.log("DETALLE PAGE::", { tool })}
            >
              Ver detalle
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleDelete(tool)}
              disabled={tool.status === "in-use"}
            >
              Borrar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
