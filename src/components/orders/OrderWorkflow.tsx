import { Check, Circle, Truck, Wallet, Package, Factory } from "lucide-react";
import { cn } from "@/lib/utils";
import { getWorkflowSteps } from "@/lib/order-workflow";
import type { Order } from "@/lib/mock-data";

const stepIcons: Record<string, React.ElementType> = {
  commande: Package,
  acompte: Wallet,
  production: Factory,
  pret: Package,
  livraison: Truck,
};

export function OrderWorkflow({ order }: { order: Order }) {
  const steps = getWorkflowSteps(order);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <p className="mb-1 text-sm font-semibold text-slate-800">
        Parcours paiement différé
      </p>
      <p className="mb-5 text-xs text-slate-500">
        Typique imprimerie : acompte à la commande, solde à la livraison — pas
        un paiement caisse immédiat.
      </p>
      <ol className="space-y-0">
        {steps.map((step, index) => {
          const Icon = stepIcons[step.id] ?? Circle;
          const isLast = index === steps.length - 1;

          return (
            <li key={step.id} className="relative flex gap-4 pb-6 last:pb-0">
              {!isLast && (
                <span
                  className={cn(
                    "absolute left-[15px] top-8 h-[calc(100%-8px)] w-0.5",
                    step.state === "done"
                      ? "bg-emerald-400"
                      : step.state === "skipped"
                        ? "bg-slate-200"
                        : "bg-slate-200"
                  )}
                />
              )}
              <div
                className={cn(
                  "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2",
                  step.state === "done" &&
                    "border-emerald-500 bg-emerald-500 text-white",
                  step.state === "current" &&
                    "border-[#1e3a5f] bg-[#1e3a5f] text-white",
                  step.state === "upcoming" &&
                    "border-slate-200 bg-white text-slate-400",
                  step.state === "skipped" &&
                    "border-slate-200 bg-slate-100 text-slate-300"
                )}
              >
                {step.state === "done" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Icon className="h-3.5 w-3.5" />
                )}
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <p
                  className={cn(
                    "text-sm font-medium",
                    step.state === "current"
                      ? "text-[#1e3a5f]"
                      : step.state === "done"
                        ? "text-slate-800"
                        : "text-slate-500"
                  )}
                >
                  {step.label}
                  {step.state === "current" && (
                    <span className="ml-2 text-xs font-normal text-[#1e3a5f]">
                      — étape actuelle
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
