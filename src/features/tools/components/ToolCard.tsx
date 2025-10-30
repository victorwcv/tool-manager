import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import type { Tool } from "@/types";

export const ToolCard = ({
  tool,
  onRemove,
}: {
  tool: Tool;
  onRemove: (toolId: string) => void;
}) => {
  return (
    <div
      className="
        flex flex-row w-full h-20 shadow-sm border rounded-lg overflow-hidden p-0"
    >
      {/* Imagen */}
      <div className="h-full w-20 flex-shrink-0 overflow-hidden border-r border-slate-200">
        <img
          src={tool.imageUrl || "/item-placeholder.jpeg"}
          alt={tool.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info principal */}
      <div className="flex-1 flex justify-between items-center p-2">
        <div>
          <h3 className="text font-semibold truncate leading-tight">
            {tool.name}
          </h3>
        </div>

        {/* Botón borrar */}
        <Button
          variant="ghost"
          size="icon"
          className="text-red-500 hover:text-red-700 hover:bg-transparent ml-2"
          onClick={() => onRemove(tool.id)}
          title="Delete"
        >
          <Trash2 size={14} strokeWidth={2} />
        </Button>
      </div>
    </div>
  );
};
