"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, KpiCard } from "@/components/ui/Card";
import { cashMovements } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export default function CaissePage() {
  const [tab, setTab] = useState<"jour" | "historique">("jour");

  const entrees = cashMovements
    .filter((m) => m.type === "entree")
    .reduce((s, m) => s + m.amount, 0);
  const sorties = cashMovements
    .filter((m) => m.type === "sortie")
    .reduce((s, m) => s + m.amount, 0);
  const ouverture = 50000;
  const solde = ouverture + entrees - sorties;

  return (
    <AppLayout title="Gestion de caisse">
      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {(
          [
            { key: "jour" as const, label: "Vue du jour" },
            { key: "historique" as const, label: "Historique" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${
              tab === t.key
                ? "bg-[#1e3a5f] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          <KpiCard label="Solde d'ouverture" value={formatCurrency(ouverture)} />
          <KpiCard
            label="Total encaissements"
            value={`+ ${formatCurrency(entrees)}`}
            accent="green"
          />
          <KpiCard
            label="Total décaissements"
            value={`− ${formatCurrency(sorties)}`}
            accent="red"
          />
          <KpiCard
            label="Solde actuel"
            value={formatCurrency(solde)}
            accent="default"
          />
        </div>

        <Card
          className="lg:col-span-2"
          title={tab === "jour" ? "Mouvements du jour" : "Historique (7 derniers jours)"}
        >
          {tab === "historique" && (
            <p className="-mt-2 mb-4 text-xs text-slate-500">
              Synthèse des journées précédentes — données simulées.
            </p>
          )}
          <ul className="divide-y divide-slate-100">
            {(tab === "jour"
              ? cashMovements
              : [
                  { time: "03/06", type: "entree" as const, description: "Soldes livraisons", amount: 285000 },
                  { time: "02/06", type: "entree" as const, description: "Acomptes commandes", amount: 420000 },
                  { time: "02/06", type: "sortie" as const, description: "Encre + consommables", amount: 95000 },
                  { time: "01/06", type: "entree" as const, description: "Encaissements journée", amount: 510000 },
                  { time: "31/05", type: "sortie" as const, description: "Salaires intérim", amount: 180000 },
                ]
            ).map((m, i) => (
              <li
                key={i}
                className="flex items-center justify-between py-3 first:pt-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      m.type === "entree"
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {m.type === "entree" ? (
                      <ArrowDownLeft className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      {m.description}
                    </p>
                    <p className="text-xs text-slate-400">{m.time}</p>
                  </div>
                </div>
                <span
                  className={`font-semibold ${
                    m.type === "entree" ? "text-emerald-600" : "text-red-600"
                  }`}
                >
                  {m.type === "entree" ? "+" : "−"}
                  {formatCurrency(m.amount)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </AppLayout>
  );
}
