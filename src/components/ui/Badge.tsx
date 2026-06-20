import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/mock-data";

const statusStyles: Record<OrderStatus, string> = {
  brouillon: "bg-slate-100 text-slate-700 ring-slate-200/60",
  en_attente: "bg-amber-50 text-amber-800 ring-amber-200/60",
  en_production: "bg-blue-50 text-blue-800 ring-blue-200/60",
  pret: "bg-emerald-50 text-emerald-800 ring-emerald-200/60",
  livre: "bg-indigo-50 text-indigo-800 ring-indigo-200/60",
  annule: "bg-red-50 text-red-800 ring-red-200/60",
};

interface BadgeProps {
  status: OrderStatus;
  label: string;
}

export function StatusBadge({ status, label }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        statusStyles[status]
      )}
    >
      {label}
    </span>
  );
}
