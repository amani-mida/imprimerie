import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { DeferredPaymentBanner } from "@/components/layout/DeferredPaymentBanner";
import { KpiCard, Card } from "@/components/ui/Card";
import { TableScroll } from "@/components/ui/TableScroll";
import { OrderStatusChart } from "@/components/charts/OrderStatusChart";
import { PaymentPhaseBadge } from "@/components/orders/PaymentPhaseBadge";
import { orders, statusLabels } from "@/lib/mock-data";
import {
  getBalance,
  getOrdersReadyForDeliveryWithBalance,
  getTotalDueAtDelivery,
  getTotalOutstanding,
} from "@/lib/order-workflow";
import { formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";
import { Eye, Truck, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const recent = orders.filter((o) => o.status !== "annule").slice(0, 5);
  const deliveryQueue = getOrdersReadyForDeliveryWithBalance(orders);
  const deliveryTotal = getTotalDueAtDelivery(orders);
  const outstanding = getTotalOutstanding(orders);

  return (
    <AppLayout title="Tableau de bord">
      <DeferredPaymentBanner
        deliveryCount={deliveryQueue.length}
        deliveryTotal={formatCurrency(deliveryTotal)}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Acomptes du jour"
          value={formatCurrency(250000)}
          sub="Encaissés à la commande"
          accent="green"
        />
        <KpiCard
          label="Reste à encaisser (global)"
          value={formatCurrency(outstanding)}
          sub="Toutes commandes actives"
          accent="red"
        />
        <KpiCard
          label="Soldes à la livraison"
          value={formatCurrency(deliveryTotal)}
          sub={`${deliveryQueue.length} commande(s) prête(s)`}
          accent="orange"
        />
        <KpiCard label="Commandes en production" value="4" accent="default" />
      </div>

      {deliveryQueue.length > 0 && (
        <Card className="mt-6 border-orange-200" title="À livrer aujourd'hui — solde à percevoir">
          <p className="-mt-2 mb-4 text-xs text-slate-500">
            Ces clients ont déjà versé un acompte ; le reliquat se règle à la remise
            des impressions.
          </p>
          <TableScroll>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Commande</th>
                  <th>Client</th>
                  <th>Acompte</th>
                  <th>Solde à la livraison</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {deliveryQueue.map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium text-[#1e3a5f]">{order.id}</td>
                    <td>{order.client.name}</td>
                    <td className="text-emerald-600">
                      {formatCurrency(order.paid)}
                    </td>
                    <td className="font-bold text-red-600">
                      {formatCurrency(getBalance(order))}
                    </td>
                    <td>
                      <Link
                        href={`/livraison/${order.id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#1e3a5f] hover:underline"
                      >
                        <Truck className="h-4 w-4" />
                        Livrer
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          <Link
            href="/livraisons"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#1e3a5f] hover:underline"
          >
            Voir toutes les livraisons avec solde
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Commandes récentes">
          <TableScroll>
            <table className="data-table">
              <thead>
                <tr>
                  <th>N°</th>
                  <th>Client</th>
                  <th>Statut</th>
                  <th>Paiement</th>
                  <th>Solde</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {recent.map((order) => (
                  <tr key={order.id}>
                    <td className="font-medium text-[#1e3a5f]">{order.id}</td>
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
                      <Link
                        href={`/commandes/${order.id}`}
                        className="text-slate-400 hover:text-[#1e3a5f]"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
        </Card>

        <Card title="Répartition des commandes">
          <OrderStatusChart />
        </Card>
      </div>
    </AppLayout>
  );
}
