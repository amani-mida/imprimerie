"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { getSession } from "@/lib/auth";
import { getTerrainOrdersForLivreur } from "@/lib/deliveries";
import { getMergedOrders } from "@/lib/order-state";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MapPin, Package, Truck } from "lucide-react";

export default function MesLivraisonsPage() {
  const [items, setItems] = useState<
    ReturnType<typeof getTerrainOrdersForLivreur>
  >([]);

  useEffect(() => {
    const session = getSession();
    if (!session) return;
    setItems(getTerrainOrdersForLivreur(session.email, getMergedOrders()));
  }, []);

  return (
    <AppLayout title="Mes livraisons terrain">
      <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <strong>Espace livreur :</strong> commandes assignées à livrer hors
        comptoir. À la remise, faites signer le client sur votre téléphone ou
        tablette (lien client — v2).
      </div>

      {items.length === 0 ? (
        <Card>
          <p className="py-12 text-center text-slate-500">
            Aucune livraison assignée pour le moment.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {items.map(({ assignment, ...order }) => (
            <Card key={order.id}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#1e3a5f]">
                      {order.id}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                      Prête
                    </span>
                  </div>
                  <p className="mt-2 font-medium text-slate-900">
                    {order.client.name}
                  </p>
                  <p className="text-sm text-slate-500">{order.client.phone}</p>
                  <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    {assignment.address}
                  </p>
                  {assignment.notes && (
                    <p className="mt-1 text-xs text-slate-400">
                      {assignment.notes}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    <span className="flex items-center gap-1 text-slate-500">
                      <Package className="h-3.5 w-3.5" />
                      {order.lines.map((l) => l.product).join(", ")}
                    </span>
                    <span>
                      Échéance : {formatDate(order.deadline ?? order.date)}
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xs text-slate-500">Montant</p>
                  <p className="text-lg font-bold text-[#1e3a5f]">
                    {formatCurrency(order.total)}
                  </p>
                  <p className="mt-1 text-xs text-emerald-600">
                    {order.paid >= order.total
                      ? "Déjà soldé"
                      : `Solde : ${formatCurrency(order.total - order.paid)}`}
                  </p>
                  <Button
                    href={`/mes-livraisons/${order.id}`}
                    className="mt-3 w-full sm:w-auto"
                  >
                    <Truck className="h-4 w-4" />
                    Livrer & faire signer
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
