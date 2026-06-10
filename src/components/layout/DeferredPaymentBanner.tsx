import { Wallet, ArrowRight } from "lucide-react";
import Link from "next/link";

interface DeferredPaymentBannerProps {
  deliveryCount: number;
  deliveryTotal: string;
}

export function DeferredPaymentBanner({
  deliveryCount,
  deliveryTotal,
}: DeferredPaymentBannerProps) {
  return (
    <div className="mb-6 rounded-xl border border-[#1e3a5f]/20 bg-gradient-to-r from-[#1e3a5f]/8 to-blue-50 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <div className="flex gap-3 sm:gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1e3a5f] text-white sm:h-12 sm:w-12">
            <Wallet className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1e3a5f]">
              Paiement différé — typique imprimerie
            </p>
            <h2 className="mt-1 text-base font-semibold text-slate-900 sm:text-lg">
              Pas une caisse « tout payé sur place »
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Vos clients commandent, versent un <strong>acompte</strong>, puis
              règlent le <strong>solde à la livraison</strong>. Chaque commande
              garde son historique : total, payé, reste dû — visible jusqu&apos;à
              la remise des impressions.
            </p>
          </div>
        </div>
        {deliveryCount > 0 && (
          <Link
            href="/livraisons"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1e3a5f] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#162d4a] sm:w-auto"
          >
            {deliveryCount} solde{deliveryCount > 1 ? "s" : ""} à la livraison
            <span className="opacity-90">({deliveryTotal})</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
