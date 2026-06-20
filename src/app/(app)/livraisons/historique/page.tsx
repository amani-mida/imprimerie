"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { TableScroll } from "@/components/ui/TableScroll";
import {
  DELIVERY_TYPE_LABELS,
  PROOF_TYPE_LABELS,
  getDeliveryHistory,
  type DeliveryRecord,
} from "@/lib/deliveries";
import { ROLE_LABELS } from "@/lib/auth";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

export default function HistoriqueLivraisonsPage() {
  const [history, setHistory] = useState<DeliveryRecord[]>([]);

  useEffect(() => {
    setHistory(getDeliveryHistory());
  }, []);

  const byComptoir = history.filter((h) => h.type === "comptoir").length;
  const byTerrain = history.filter((h) => h.type === "terrain").length;

  return (
    <AppLayout title="Historique des livraisons">
      <Link
        href="/livraisons"
        className="-mt-2 mb-4 inline-flex items-center gap-1 text-sm text-[#1e3a5f] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux livraisons comptoir
      </Link>

      <p className="mb-6 text-sm text-slate-600">
        Vue CEO : qui a livré quelle commande, par quel canal (comptoir ou
        terrain), avec quelle preuve de signature.
      </p>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Total livraisons</p>
          <p className="mt-1 text-2xl font-bold text-[#1e3a5f]">
            {history.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Au comptoir</p>
          <p className="mt-1 text-2xl font-bold">{byComptoir}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Terrain (livreur)</p>
          <p className="mt-1 text-2xl font-bold">{byTerrain}</p>
        </Card>
      </div>

      <Card title="Journal des livraisons">
        <TableScroll>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Commande</th>
                <th>Client</th>
                <th>Type</th>
                <th>Livré par</th>
                <th>Preuve</th>
                <th>Encaissé</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Aucune livraison enregistrée.
                  </td>
                </tr>
              ) : (
                history.map((row) => (
                  <tr key={row.id}>
                    <td>
                      {new Intl.DateTimeFormat("fr-FR", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      }).format(new Date(row.completedAt))}
                    </td>
                    <td className="font-medium text-[#1e3a5f]">
                      {row.orderId}
                    </td>
                    <td>{row.clientName}</td>
                    <td>
                      <span
                        className={
                          row.type === "terrain"
                            ? "text-blue-700"
                            : "text-slate-700"
                        }
                      >
                        {DELIVERY_TYPE_LABELS[row.type]}
                      </span>
                    </td>
                    <td>
                      <span className="font-medium">{row.deliveredByName}</span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        {ROLE_LABELS[row.deliveredByRole]}
                      </span>
                    </td>
                    <td className="text-xs">
                      {PROOF_TYPE_LABELS[row.proofType]}
                    </td>
                    <td>
                      {row.balanceCollected > 0
                        ? formatCurrency(row.balanceCollected)
                        : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </TableScroll>
      </Card>
    </AppLayout>
  );
}
