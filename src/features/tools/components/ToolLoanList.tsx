import { useLoanList } from "@/stores/loanList";
import { ToolCard } from "./ToolCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";

export const ToolLoanList: React.FC = () => {
  const { removeFromLoanList, loanList } = useLoanList();
  const navigate = useNavigate();

  return (
    <div className="p-2">
      <h2 className="text-2xl font-bold mb-4 text-center">Lista a prestar</h2>
      <div className="space-y-4">
        {loanList.map((tool) => (
          <ToolCard key={tool.id} tool={tool} onRemove={removeFromLoanList} />
        ))}
      </div>
      <div className="flex items-center justify-between mt-8">
        <h3 className="text-xl font-semibold">Total: {loanList.length}</h3>
        <Button onClick={() => navigate("/admin/loans")}>
          Continuar <ArrowRight />
        </Button>
      </div>
    </div>
  );
};
