import { cn } from "@/lib/utils";
import {
  getPaymentPhase,
  paymentPhaseLabels,
  type PaymentPhase,
} from "@/lib/order-workflow";
import type { Order } from "@/lib/mock-data";

const styles: Record<PaymentPhase, string> = {
  non_paye: "bg-slate-100 text-slate-700",
  acompte_partiel: "bg-amber-100 text-amber-800",
  acompte_ok: "bg-blue-100 text-blue-800",
  solde_a_livraison: "bg-orange-100 text-orange-900 ring-1 ring-orange-300",
  solde: "bg-emerald-100 text-emerald-800",
};

export function PaymentPhaseBadge({ order }: { order: Order }) {
  const phase = getPaymentPhase(order);
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[phase]
      )}
    >
      {paymentPhaseLabels[phase]}
    </span>
  );
}
