import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
}

export function Card({ children, className, title, description }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-6",
        className
      )}
    >
      {title && (
        <div className="mb-5">
          <h3 className="text-sm font-semibold tracking-tight text-slate-900">
            {title}
          </h3>
          {description && (
            <p className="mt-1 text-xs text-slate-500">{description}</p>
          )}
        </div>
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

const accentStyles = {
  default: {
    bar: "bg-slate-400",
    value: "text-slate-900",
    glow: "from-slate-500/5",
  },
  green: {
    bar: "bg-emerald-500",
    value: "text-emerald-600",
    glow: "from-emerald-500/8",
  },
  orange: {
    bar: "bg-amber-500",
    value: "text-amber-600",
    glow: "from-amber-500/8",
  },
  red: {
    bar: "bg-red-500",
    value: "text-red-600",
    glow: "from-red-500/8",
  },
};

export function KpiCard({ label, value, sub, accent = "default" }: KpiCardProps) {
  const styles = accentStyles[accent];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6",
        `bg-gradient-to-br ${styles.glow} to-white`
      )}
    >
      <div className={cn("absolute left-0 top-0 h-1 w-full", styles.bar)} />
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p
        className={cn(
          "mt-2 text-2xl font-bold tracking-tight sm:text-3xl",
          styles.value
        )}
      >
        {value}
      </p>
      {sub && <p className="mt-1.5 text-xs text-slate-400">{sub}</p>}
    </div>
  );
}
