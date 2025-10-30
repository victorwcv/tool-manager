import type { Loan } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CalendarDays } from "lucide-react";
import { format, differenceInDays } from "date-fns";

interface Props {
  loans: Loan[];
}

export const ActiveLoansTable: React.FC<Props> = ({ loans }) => {
  if (loans.length === 0)
    return (
      <p className="text-sm text-muted-foreground">No hay préstamos activos.</p>
    );

  return (
    <div className="overflow-auto max-h-72 rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Voucher</TableHead>
            <TableHead>Herramienta</TableHead>
            <TableHead>Técnico</TableHead>
            <TableHead>Devolución</TableHead>
            <TableHead className="text-right">Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loans.map((l) => {
            const daysLeft = differenceInDays(l.dueAt.toDate(), new Date());
            const isOverdue = daysLeft < 0;

            return (
              <TableRow key={l.id}>
                <TableCell className="font-medium">{l.voucherId}</TableCell>
                <TableCell>{l.toolName}</TableCell>
                <TableCell>{l.borrowerName}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-muted-foreground" />
                    <span>{format(l.dueAt.toDate(), "dd/MM/yyyy")}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={isOverdue ? "destructive" : "default"}>
                    {isOverdue
                      ? `${Math.abs(daysLeft)} días atr.`
                      : ` ${daysLeft} días`}
                  </Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
