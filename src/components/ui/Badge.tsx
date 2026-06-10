import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/mock-data";

const statusStyles: Record<OrderStatus, string> = {
  brouillon: "bg-slate-100 text-slate-700",
  en_attente: "bg-amber-100 text-amber-800",
  en_production: "bg-blue-100 text-blue-800",
  pret: "bg-emerald-100 text-emerald-800",
  livre: "bg-indigo-100 text-indigo-800",
  annule: "bg-red-100 text-red-800",
};

interface BadgeProps {
  status: OrderStatus;
  label: string;
}

export function StatusBadge({ status, label }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status]
      )}
    >
      {label}
    </span>
  );
}
