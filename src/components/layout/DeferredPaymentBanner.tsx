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
    <div className="mb-6 overflow-hidden rounded-2xl border border-[var(--primary)]/15 bg-gradient-to-br from-[var(--primary)]/8 via-white to-orange-50/50 p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary-light)] to-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/25">
            <Wallet className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-bold uppercase tracking-widest text-[var(--primary)]">
              Paiement différé
            </p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
              Acompte à la commande, solde à la livraison
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Chaque commande garde son historique : total, payé, reste dû —
              visible jusqu&apos;à la remise des impressions.
            </p>
          </div>
        </div>
        {deliveryCount > 0 && (
          <Link
            href="/livraisons"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[var(--primary)]/25 transition-all hover:bg-[var(--primary-dark)] hover:shadow-lg sm:w-auto"
          >
            {deliveryCount} solde{deliveryCount > 1 ? "s" : ""} à percevoir
            <span className="opacity-80">({deliveryTotal})</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
