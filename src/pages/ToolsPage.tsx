import { Button } from "@/components/ui/button";
import { ToolFilterBar, ToolLoanList, ToolTable } from "@/features/tools";
import { ToolForm } from "@/features/tools/components/ToolForm";
import { useTools } from "@/features/tools/hooks/useTools";
import type { ToolType } from "@/types";
import { PlusCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { useLoanList } from "@/stores/loanList";

export const ToolsPage = () => {
  // ✅ Data State
  const { data: tools, isLoading, error } = useTools();

  // ✅ Loan List State
  const loanList = useLoanList((state) => state.loanList);

  // ✅ UI State
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<ToolType | "all">("all");
  const [openForm, setOpenForm] = useState(false);

  // ✅ Filtered tools
  const filtered = useMemo(() => {
    if (!tools) return [];
    return tools.filter((t) => {
      const matchesQuery = (t.name + " " + (t.description ?? ""))
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchesType = typeFilter === "all" ? true : t.type === typeFilter;
      return matchesQuery && matchesType;
    });
  }, [tools, query, typeFilter]);

  // ✅ Loading & error
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>❌ Error loading tools</div>;

  return (
    <div className="flex">
      {/* Left section: Table + Filters */}
      <div className="flex-1 p-6">
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <ToolFilterBar
              query={query}
              setQuery={setQuery}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => setOpenForm(true)}
              className="flex items-center gap-2"
            >
              <PlusCircle className="h-4 w-4" />
              Nueva herramienta
            </Button>

            <ToolForm openForm={openForm} setOpenForm={setOpenForm} />
          </div>
        </div>

        <ToolTable data={filtered} />
      </div>

      {/* Right section: Loan list */}
      { loanList.length > 0 && (
        <div className="w-sm overflow-auto ml-8">
          <ToolLoanList />
        </div>
      )}
    </div>
  );
};
