import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { PaymentPhaseBadge } from "@/components/orders/PaymentPhaseBadge";
import { orders } from "@/lib/mock-data";
import {
  getBalance,
  getOrdersReadyForDeliveryWithBalance,
  getTotalDueAtDelivery,
} from "@/lib/order-workflow";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Truck, CreditCard, AlertCircle } from "lucide-react";

export default function LivraisonsPage() {
  const readyWithBalance = getOrdersReadyForDeliveryWithBalance(orders);
  const totalDue = getTotalDueAtDelivery(orders);

  return (
    <AppLayout title="Soldes à percevoir à la livraison">
      <div className="mb-6 rounded-xl border border-orange-200 bg-orange-50 p-4">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 shrink-0 text-orange-600" />
          <div>
            <p className="text-sm font-semibold text-orange-900">
              Le cas que les caisses classiques gèrent mal
            </p>
            <p className="mt-1 text-sm text-orange-800/90">
              Ces commandes sont <strong>terminées et prêtes</strong>, mais le
              client n&apos;a pas encore payé le solde. C&apos;est au moment de
              la remise que vous encaissez le reliquat — pas au passage en caisse
              initial.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-sm text-slate-500">Commandes prêtes avec solde</p>
          <p className="mt-1 text-3xl font-bold text-[#1e3a5f]">
            {readyWithBalance.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Montant à encaisser à la livraison</p>
          <p className="mt-1 text-3xl font-bold text-red-600">
            {formatCurrency(totalDue)}
          </p>
        </Card>
      </div>

      <Card title="Liste — prêtes à livrer, solde dû">
        {readyWithBalance.length === 0 ? (
          <p className="py-8 text-center text-slate-400">
            Aucune commande en attente de livraison avec solde.
          </p>
        ) : (
          <TableScroll>
            <table className="data-table">
              <thead>
                <tr>
                  <th>N° commande</th>
                  <th>Client</th>
                  <th>Échéance</th>
                  <th>Total</th>
                  <th>Acompte versé</th>
                  <th>Solde à la livraison</th>
                  <th>Statut paiement</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {readyWithBalance.map((order) => {
                  const balance = getBalance(order);
                  return (
                    <tr key={order.id}>
                      <td className="font-medium text-[#1e3a5f]">{order.id}</td>
                      <td>{order.client.name}</td>
                      <td>
                        {order.deadline
                          ? formatDate(order.deadline)
                          : "—"}
                      </td>
                      <td>{formatCurrency(order.total)}</td>
                      <td className="text-emerald-600">
                        {formatCurrency(order.paid)}
                      </td>
                      <td className="text-lg font-bold text-red-600">
                        {formatCurrency(balance)}
                      </td>
                      <td>
                        <PaymentPhaseBadge order={order} />
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            href={`/livraison/${order.id}`}
                            className="!px-3 !py-1.5 text-xs"
                          >
                            <Truck className="h-3.5 w-3.5" />
                            Livrer & encaisser
                          </Button>
                          <Link
                            href={`/commandes/${order.id}/paiement`}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <CreditCard className="h-3.5 w-3.5" />
                            Solde seul
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </TableScroll>
        )}
      </Card>
    </AppLayout>
  );
}
