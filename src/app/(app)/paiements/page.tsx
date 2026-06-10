import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { TableScroll } from "@/components/ui/TableScroll";
import { PaymentPhaseBadge } from "@/components/orders/PaymentPhaseBadge";
import { orders, statusLabels } from "@/lib/mock-data";
import {
  getBalance,
  getOrdersReadyForDeliveryWithBalance,
} from "@/lib/order-workflow";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";
import { Truck } from "lucide-react";

export default function PaiementsPage() {
  const withBalance = orders.filter(
    (o) => getBalance(o) > 0 && o.status !== "annule"
  );
  const atDelivery = getOrdersReadyForDeliveryWithBalance(orders);
  const otherOutstanding = withBalance.filter(
    (o) => !atDelivery.some((d) => d.id === o.id)
  );

  return (
    <AppLayout title="Paiements & encours">
      <p className="-mt-4 mb-6 text-sm text-slate-600">
        Suivi des acomptes et soldes — chaque ligne correspond à une commande
        ouverte, pas à une vente caisse clôturée en une fois.
      </p>

      <Card
        className="mb-6 border-orange-200"
        title="Priorité : soldes à percevoir à la livraison"
      >
        {atDelivery.length === 0 ? (
          <p className="text-sm text-slate-400">Aucune commande dans ce cas.</p>
        ) : (
          <TableScroll>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Commande</th>
                  <th>Client</th>
                  <th>Statut</th>
                  <th>Acompte</th>
                  <th>Solde à la livraison</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {atDelivery.map((o) => (
                <tr key={o.id}>
                  <td className="font-medium text-[#1e3a5f]">{o.id}</td>
                  <td>{o.client.name}</td>
                  <td>
                    <StatusBadge
                      status={o.status}
                      label={statusLabels[o.status]}
                    />
                  </td>
                  <td className="text-emerald-600">
                    {formatCurrency(o.paid)}
                  </td>
                  <td className="font-bold text-red-600">
                    {formatCurrency(getBalance(o))}
                  </td>
                  <td>
                    <Link
                      href={`/livraison/${o.id}`}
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
        )}
      </Card>

      <Card title="Autres commandes avec solde (acompte ou solde en cours)">
        <TableScroll>
          <table className="data-table">
          <thead>
            <tr>
              <th>Commande</th>
              <th>Client</th>
              <th>Date</th>
              <th>Phase paiement</th>
              <th>Total</th>
              <th>Solde</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {otherOutstanding.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-6 text-center text-slate-400">
                  Aucune autre commande avec encours.
                </td>
              </tr>
            ) : (
              otherOutstanding.map((o) => (
                <tr key={o.id}>
                  <td className="font-medium text-[#1e3a5f]">{o.id}</td>
                  <td>{o.client.name}</td>
                  <td>{formatDate(o.date)}</td>
                  <td>
                    <PaymentPhaseBadge order={o} />
                  </td>
                  <td>{formatCurrency(o.total)}</td>
                  <td className="font-medium text-red-600">
                    {formatCurrency(getBalance(o))}
                  </td>
                  <td>
                    <Link
                      href={`/commandes/${o.id}/paiement`}
                      className="text-sm font-medium text-[#1e3a5f] hover:underline"
                    >
                      Enregistrer acompte / solde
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
