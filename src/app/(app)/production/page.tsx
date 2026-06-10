"use client";

import { useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { TableScroll } from "@/components/ui/TableScroll";
import { orders } from "@/lib/mock-data";
import { Eye } from "lucide-react";

type Tab = "en_attente" | "en_production" | "pret";

const tabs: { key: Tab; label: string }[] = [
  { key: "en_attente", label: "En attente" },
  { key: "en_production", label: "En cours" },
  { key: "pret", label: "Terminées" },
];

export default function ProductionPage() {
  const [activeTab, setActiveTab] = useState<Tab>("en_production");

  const productionOrders = orders.filter(
    (o) =>
      o.status === activeTab ||
      (activeTab === "pret" && o.status === "pret")
  );

  return (
    <AppLayout title="Suivi de production">
      <Card>
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto border-b border-slate-100 px-4 pb-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === tab.key
                  ? "bg-[#1e3a5f] text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <TableScroll>
          <table className="data-table">
            <thead>
              <tr>
                <th>N° commande</th>
                <th>Client</th>
                <th>Articles</th>
                <th>Assigné à</th>
                <th>Progression</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {productionOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    Aucune commande dans cet onglet
                  </td>
                </tr>
              ) : (
                productionOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium text-[#1e3a5f]">{order.id}</td>
                    <td>{order.client.name}</td>
                    <td className="max-w-[200px] truncate text-slate-600">
                      {order.lines.map((l) => l.product).join(", ")}
                    </td>
                    <td>{order.assignedTo ?? "—"}</td>
                    <td className="min-w-[180px]">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-blue-500 transition-all"
                            style={{ width: `${order.progress ?? 0}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">
                          {order.progress ?? 0}%
                        </span>
                      </div>
                    </td>
                    <td>
                      <Link
                        href={`/commandes/${order.id}`}
                        className="text-slate-400 hover:text-[#1e3a5f]"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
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
