import Link from "next/link";
import { notFound } from "next/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { StatusBadge } from "@/components/ui/Badge";
import { PaymentPhaseBadge } from "@/components/orders/PaymentPhaseBadge";
import { clients, orders, quotes, statusLabels } from "@/lib/mock-data";
import { getBalance } from "@/lib/order-workflow";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Phone, Mail, ShoppingCart, FileText } from "lucide-react";

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = clients.find((c) => c.id === id);
  if (!client) notFound();

  const clientOrders = orders.filter((o) => o.client.id === id);
  const clientQuotes = quotes.filter((q) => q.client.id === id);
  const totalSpent = clientOrders
    .filter((o) => o.status !== "annule")
    .reduce((s, o) => s + o.paid, 0);
  const outstanding = clientOrders
    .filter((o) => o.status !== "annule" && o.status !== "livre")
    .reduce((s, o) => s + getBalance(o), 0);

  return (
    <AppLayout
      title={client.name}
      action={
        <Button href="/commandes/nouvelle">
          <ShoppingCart className="h-4 w-4" />
          Nouvelle commande
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <Card>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1e3a5f]/10 text-2xl font-bold text-[#1e3a5f]">
              {client.name.charAt(0)}
            </div>
            <h2 className="mt-4 text-xl font-semibold">{client.name}</h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <Phone className="h-4 w-4" />
              {client.phone}
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
              <Mail className="h-4 w-4" />
              contact@
              {client.name.toLowerCase().replace(/\s+/g, "")}.sn
            </p>
          </Card>

          <div className="grid grid-cols-1 gap-3">
            <Card>
              <p className="text-xs text-slate-500">Total encaissé</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">
                {formatCurrency(totalSpent)}
              </p>
            </Card>
            <Card>
              <p className="text-xs text-slate-500">Encours actuel</p>
              <p className="mt-1 text-xl font-bold text-red-600">
                {formatCurrency(outstanding)}
              </p>
            </Card>
            <Card>
              <p className="text-xs text-slate-500">Commandes</p>
              <p className="mt-1 text-xl font-bold text-[#1e3a5f]">
                {clientOrders.length}
              </p>
            </Card>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <Card title="Commandes">
            {clientOrders.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">
                Aucune commande pour ce client.
              </p>
            ) : (
              <TableScroll>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>N°</th>
                      <th>Date</th>
                      <th>Statut</th>
                      <th>Paiement</th>
                      <th>Total</th>
                      <th>Solde</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <Link
                          href={`/commandes/${order.id}`}
                          className="font-medium text-[#1e3a5f] hover:underline"
                        >
                          {order.id}
                        </Link>
                      </td>
                      <td>{formatDate(order.date)}</td>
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
                    </tr>
                  ))}
                  </tbody>
                </table>
              </TableScroll>
            )}
          </Card>

          {clientQuotes.length > 0 && (
            <Card title="Devis">
              <TableScroll>
                <table className="data-table">
                <thead>
                  <tr>
                    <th>N°</th>
                    <th>Date</th>
                    <th>Montant</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {clientQuotes.map((quote) => (
                    <tr key={quote.id}>
                      <td>
                        <Link
                          href={`/devis/${quote.id}`}
                          className="font-medium text-[#1e3a5f] hover:underline"
                        >
                          {quote.id}
                        </Link>
                      </td>
                      <td>{formatDate(quote.date)}</td>
                      <td>{formatCurrency(quote.total)}</td>
                      <td>
                        <Link
                          href={`/devis/${quote.id}`}
                          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-[#1e3a5f]"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Voir
                        </Link>
                      </td>
                    </tr>
                  ))}
                  </tbody>
                </table>
              </TableScroll>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
