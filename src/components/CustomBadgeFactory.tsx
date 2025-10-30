import { Badge } from "./ui/badge";

export function CustomBadgeFactory<T extends string>(
  statusData: Record<T, { label: string; color: string }>
) {
  return function ({ status }: { status: T }) {
    return <Badge className={statusData[status].color}>{statusData[status].label}</Badge>;
  };
}
