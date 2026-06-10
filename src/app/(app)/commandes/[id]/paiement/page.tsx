"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { orders } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function PaiementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  const balance = order.total - order.paid;

  return (
    <AppLayout title={`Enregistrer un paiement — ${order.id}`}>
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        <Card title="Récapitulatif">
          <div className="space-y-4">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Client</p>
              <p className="font-semibold">{order.client.name}</p>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="text-slate-600">Montant total</span>
              <span className="text-lg font-bold">
                {formatCurrency(order.total)}
              </span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="text-slate-600">Total payé</span>
              <span className="text-lg font-bold text-emerald-600">
                {formatCurrency(order.paid)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Solde restant</span>
              <span className="text-xl font-bold text-red-600">
                {formatCurrency(balance)}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Nouveau paiement">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Type de paiement
              </label>
              <select className="w-full" defaultValue="acompte">
                <option value="acompte">Acompte</option>
                <option value="solde">Solde</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Montant (FCFA)
              </label>
              <input type="number" defaultValue={balance} max={balance} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Date
              </label>
              <input type="date" defaultValue="2024-06-04" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Mode de paiement
              </label>
              <select className="w-full">
                <option>Espèces</option>
                <option>Virement bancaire</option>
                <option>Mobile Money</option>
                <option>Chèque</option>
                <option>Carte bancaire</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Référence / N° reçu
              </label>
              <input type="text" placeholder="REC-000" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Note
              </label>
              <textarea rows={2} placeholder="Optionnel" />
            </div>
            <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:gap-3">
              <Button
                variant="outline"
                href={`/commandes/${order.id}`}
                className="w-full sm:w-auto"
              >
                Annuler
              </Button>
              <Button type="submit" className="w-full flex-1">
                Enregistrer le paiement
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </AppLayout>
  );
}
