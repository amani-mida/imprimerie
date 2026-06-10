import Link from "next/link";
import { notFound } from "next/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { StatusBadge } from "@/components/ui/Badge";
import { OrderWorkflow } from "@/components/orders/OrderWorkflow";
import { PaymentPhaseBadge } from "@/components/orders/PaymentPhaseBadge";
import { orders, statusLabels } from "@/lib/mock-data";
import { getBalance } from "@/lib/order-workflow";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  Printer,
  MoreHorizontal,
  Phone,
  Download,
  FileText,
  Image,
  CreditCard,
  Truck,
} from "lucide-react";

export default async function CommandeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  const balance = getBalance(order);

  return (
    <AppLayout
      title={order.id}
      action={
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none">
            <Printer className="h-4 w-4" />
            Imprimer
          </Button>
          <Button variant="outline" className="flex-1 sm:flex-none">
            <MoreHorizontal className="h-4 w-4" />
            Actions
          </Button>
        </div>
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <StatusBadge
          status={order.status}
          label={statusLabels[order.status]}
        />
        <PaymentPhaseBadge order={order} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <OrderWorkflow order={order} />
          <Card>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1e3a5f]/10 text-[#1e3a5f]">
                {order.client.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  {order.client.name}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                  <Phone className="h-3.5 w-3.5" />
                  {order.client.phone}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Date : {formatDate(order.date)}
                  {order.deadline &&
                    ` · Échéance : ${formatDate(order.deadline)}`}
                </p>
              </div>
            </div>
            {order.note && (
              <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                {order.note}
              </p>
            )}
          </Card>

          <Card title="Articles">
            <TableScroll>
              <table className="data-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Qté</th>
                  <th>Prix unit.</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.lines.map((line, i) => (
                  <tr key={i}>
                    <td>{line.product}</td>
                    <td>{line.quantity.toLocaleString("fr-FR")}</td>
                    <td>{formatCurrency(line.unitPrice)}</td>
                    <td className="font-medium">
                      {formatCurrency(line.quantity * line.unitPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3} className="text-right font-semibold">
                    Total commande
                  </td>
                  <td className="font-bold text-[#1e3a5f]">
                    {formatCurrency(order.total)}
                  </td>
                </tr>
              </tfoot>
              </table>
            </TableScroll>
          </Card>

          {order.files && order.files.length > 0 && (
            <Card title="Fichiers joints">
              <div className="space-y-2">
                {order.files.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center justify-between rounded-lg border border-slate-100 p-3"
                  >
                    <div className="flex items-center gap-3">
                      {file.type === "pdf" ? (
                        <FileText className="h-5 w-5 text-red-500" />
                      ) : (
                        <Image className="h-5 w-5 text-blue-500" />
                      )}
                      <span className="text-sm font-medium">{file.name}</span>
                    </div>
                    <button
                      type="button"
                      className="flex items-center gap-1 text-sm text-[#1e3a5f] hover:underline"
                    >
                      <Download className="h-4 w-4" />
                      Télécharger
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card title="Paiements">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Total</span>
                <span className="font-semibold">
                  {formatCurrency(order.total)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payé</span>
                <span className="font-semibold text-emerald-600">
                  {formatCurrency(order.paid)}
                </span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="text-slate-500">Solde</span>
                <span
                  className={
                    balance > 0
                      ? "font-bold text-red-600"
                      : "font-bold text-emerald-600"
                  }
                >
                  {formatCurrency(balance)}
                </span>
              </div>
            </div>

            {order.payments && order.payments.length > 0 && (
              <ul className="mt-4 space-y-2 border-t pt-4">
                {order.payments.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-lg bg-slate-50 px-3 py-2 text-xs"
                  >
                    <div className="flex justify-between font-medium">
                      <span>
                        {p.type === "acompte" ? "Acompte" : "Solde"} —{" "}
                        {p.mode}
                      </span>
                      <span className="text-emerald-600">
                        {formatCurrency(p.amount)}
                      </span>
                    </div>
                    <span className="text-slate-400">
                      {formatDate(p.date)}
                      {p.reference && ` · ${p.reference}`}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {balance > 0 && (
              <Button
                href={`/commandes/${order.id}/paiement`}
                className="mt-4 w-full"
              >
                <CreditCard className="h-4 w-4" />
                Enregistrer un paiement
              </Button>
            )}
          </Card>

          {order.status === "pret" && balance > 0 && (
            <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
              <p className="text-sm font-medium text-orange-900">
                Solde à percevoir à la livraison
              </p>
              <p className="mt-1 text-2xl font-bold text-red-600">
                {formatCurrency(balance)}
              </p>
              <Button
                href={`/livraison/${order.id}`}
                className="mt-3 w-full"
              >
                <Truck className="h-4 w-4" />
                Livrer et encaisser le solde
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
