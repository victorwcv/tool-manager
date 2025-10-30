import { useLoans } from "@/features/loan";
import { isToday, isPast } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Clock, AlertTriangle } from "lucide-react";
import { ActiveLoansTable } from "./ActiveLoansTable";
import { DashboardSkeleton } from "./DashboardSkeleton";

export const Dashboard: React.FC = () => {
  const { data: loans = [], isLoading } = useLoans(); // ← usaremos isLoading

  if (isLoading) return <DashboardSkeleton />;

  const active = loans.filter((l) => !l.backAt);
  const overdue = active.filter((l) => isPast(l.dueAt.toDate()));
  const returnedToday = loans.filter((l) => l.backAt && isToday(l.backAt.toDate()));

  const stats = [
    { label: "Activas", value: active.length, icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Atrasadas", value: overdue.length, icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
    { label: "Devueltas hoy", value: returnedToday.length, icon: Clock, color: "text-green-600", bg: "bg-green-50" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className={s.bg}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{s.label}</CardTitle>
              <s.icon className={`h-5 w-5 ${s.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{s.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabla Responsive */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Préstamos activos</CardTitle>
        </CardHeader>
        <CardContent>
          <ActiveLoansTable loans={active} />
        </CardContent>
      </Card>
    </div>
  );
};