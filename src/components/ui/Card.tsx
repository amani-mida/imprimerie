import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export function Card({ children, className, title }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5",
        className
      )}
    >
      {title && (
        <h3 className="mb-4 text-sm font-semibold text-slate-800">{title}</h3>
      )}
      {children}
    </div>
  );
}

interface KpiCardProps {
  label: string;
  value: string;
  sub?: string;
  accent?: "default" | "green" | "orange" | "red";
}

export function KpiCard({ label, value, sub, accent = "default" }: KpiCardProps) {
  const valueColors = {
    default: "text-slate-900",
    green: "text-emerald-600",
    orange: "text-amber-600",
    red: "text-red-600",
  };

  return (
    <Card>
      <p className="text-sm text-slate-500">{label}</p>
      <p className={cn("mt-1 text-xl font-bold sm:text-2xl", valueColors[accent])}>
        {value}
      </p>
      {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
    </Card>
  );
}
