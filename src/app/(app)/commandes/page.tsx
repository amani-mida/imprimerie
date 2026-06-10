"use client";

import { useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { StatusBadge } from "@/components/ui/Badge";
import { PaymentPhaseBadge } from "@/components/orders/PaymentPhaseBadge";
import { orders, statusLabels, type OrderStatus } from "@/lib/mock-data";
import { getBalance } from "@/lib/order-workflow";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Plus, Search, Eye, Pencil, Trash2 } from "lucide-react";

export default function CommandesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.client.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AppLayout
      title="Liste des commandes"
      action={
        <Button href="/commandes/nouvelle">
          <Plus className="h-4 w-4" />
          Nouvelle commande
        </Button>
      }
    >
      <Card>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <div className="relative w-full sm:min-w-[240px] sm:flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Rechercher par n° ou client..."
              className="w-full pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:min-w-[180px] sm:w-auto"
          >
            <option value="all">Tous les statuts</option>
            {(Object.keys(statusLabels) as OrderStatus[]).map((s) => (
              <option key={s} value={s}>
                {statusLabels[s]}
              </option>
            ))}
          </select>
          <div className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:contents">
            <input type="date" className="w-full sm:w-auto" defaultValue="2024-06-01" />
            <input type="date" className="w-full sm:w-auto" defaultValue="2024-06-30" />
          </div>
        </div>

        <TableScroll>
          <table className="data-table">
            <thead>
              <tr>
                <th>N° commande</th>
                <th>Date</th>
                <th>Client</th>
                  <th>Statut</th>
                  <th>Paiement</th>
                  <th>Montant total</th>
                  <th>Solde dû</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id}>
                  <td className="font-medium text-[#1e3a5f]">{order.id}</td>
                  <td>{formatDate(order.date)}</td>
                  <td>{order.client.name}</td>
                  <td>
                    <StatusBadge
                      status={order.status}
                      label={statusLabels[order.status]}
                    />
                  </td>
                  <td>
                    <PaymentPhaseBadge order={order} />
                  </td>
                  <td>{formatCurrency(order.total)}</td>
                  <td
                    className={
                      getBalance(order) > 0
                        ? "font-medium text-red-600"
                        : "text-emerald-600"
                    }
                  >
                    {getBalance(order) > 0
                      ? formatCurrency(getBalance(order))
                      : "Soldé"}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Link
                        href={`/commandes/${order.id}`}
                        className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#1e3a5f]"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-amber-600"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroll>

        <div className="mt-4 flex items-center justify-end gap-2 text-sm text-slate-500">
          <span>Page 1 sur 1</span>
          <button type="button" className="rounded border px-3 py-1 hover:bg-slate-50">
            Préc.
          </button>
          <button type="button" className="rounded border px-3 py-1 hover:bg-slate-50">
            Suiv.
          </button>
        </div>
      </Card>
    </AppLayout>
  );
}
