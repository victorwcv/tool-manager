import { FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ToolType } from "@/types";

interface Props {
  query: string;
  setQuery: (query: string) => void;
  typeFilter: string;
  setTypeFilter: (type: ToolType | "all") => void;
}

export const ToolFilterBar: React.FC<Props> = ({
  query,
  setQuery,
  typeFilter,
  setTypeFilter,
}) => {
  return (
    <>
      <FormItem>
        <Input
        type="search"
          id="search"
          placeholder="Buscar herramientas..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-[320px]"
        />
      </FormItem>

      <FormItem>
        <Select onValueChange={setTypeFilter} defaultValue={typeFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Tipo de herramienta" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            <SelectItem value="unique">Unico</SelectItem>
            <SelectItem value="stock">Multiples</SelectItem>
          </SelectContent>
        </Select>
      </FormItem>
    </>
  );
};
