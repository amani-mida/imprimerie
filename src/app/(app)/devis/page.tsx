"use client";

import { useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import {
  quotes,
  quoteStatusLabels,
  type QuoteStatus,
} from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Plus, Search, Eye, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const statusColors: Record<QuoteStatus, string> = {
  brouillon: "bg-slate-100 text-slate-600",
  envoye: "bg-blue-100 text-blue-700",
  accepte: "bg-emerald-100 text-emerald-700",
  refuse: "bg-red-100 text-red-700",
  expire: "bg-amber-100 text-amber-700",
  converti: "bg-[#1e3a5f]/10 text-[#1e3a5f]",
};

export default function DevisPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = quotes.filter((q) => {
    const matchSearch =
      q.id.toLowerCase().includes(search.toLowerCase()) ||
      q.client.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || q.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AppLayout
      title="Devis"
      action={
        <Button href="/devis/nouveau">
          <Plus className="h-4 w-4" />
          Nouveau devis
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
            {(Object.keys(quoteStatusLabels) as QuoteStatus[]).map((s) => (
              <option key={s} value={s}>
                {quoteStatusLabels[s]}
              </option>
            ))}
          </select>
        </div>

        <TableScroll>
          <table className="data-table">
            <thead>
              <tr>
                <th>N° devis</th>
                <th>Date</th>
                <th>Client</th>
                <th>Validité</th>
                <th>Statut</th>
                <th>Montant</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Aucun devis trouvé.
                  </td>
                </tr>
              ) : (
                filtered.map((quote) => (
                  <tr key={quote.id}>
                    <td className="font-medium text-[#1e3a5f]">{quote.id}</td>
                    <td>{formatDate(quote.date)}</td>
                    <td>{quote.client.name}</td>
                    <td>{formatDate(quote.validUntil)}</td>
                    <td>
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                          statusColors[quote.status]
                        )}
                      >
                        {quoteStatusLabels[quote.status]}
                      </span>
                    </td>
                    <td className="font-medium">
                      {formatCurrency(quote.total)}
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <Link
                          href={`/devis/${quote.id}`}
                          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#1e3a5f]"
                          title="Voir le devis"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        {quote.status === "accepte" && (
                          <Link
                            href={`/devis/${quote.id}`}
                            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-emerald-600"
                            title="Convertir en commande"
                          >
                            <ArrowRightLeft className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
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
