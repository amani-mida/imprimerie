import Link from "next/link";
import { notFound } from "next/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { quotes, quoteStatusLabels } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  Printer,
  Phone,
  ArrowRightLeft,
  Send,
  Check,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  brouillon: "bg-slate-100 text-slate-600",
  envoye: "bg-blue-100 text-blue-700",
  accepte: "bg-emerald-100 text-emerald-700",
  refuse: "bg-red-100 text-red-700",
  expire: "bg-amber-100 text-amber-700",
  converti: "bg-[#1e3a5f]/10 text-[#1e3a5f]",
};

export default async function DevisDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quote = quotes.find((q) => q.id === id);
  if (!quote) notFound();

  const canConvert =
    quote.status === "accepte" || quote.status === "envoye";

  return (
    <AppLayout
      title={quote.id}
      action={
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none">
            <Printer className="h-4 w-4" />
            Imprimer
          </Button>
          {quote.status === "envoye" && (
            <>
              <Button variant="outline" className="flex-1 sm:flex-none">
                <X className="h-4 w-4" />
                Refusé
              </Button>
              <Button variant="outline" className="flex-1 sm:flex-none">
                <Check className="h-4 w-4" />
                Accepté
              </Button>
            </>
          )}
          {quote.status === "brouillon" && (
            <Button className="w-full sm:w-auto">
              <Send className="h-4 w-4" />
              Envoyer au client
            </Button>
          )}
        </div>
      }
    >
      <div className="mb-4">
        <span
          className={cn(
            "inline-flex rounded-full px-3 py-1 text-sm font-medium",
            statusColors[quote.status]
          )}
        >
          {quoteStatusLabels[quote.status]}
        </span>
        {quote.convertedOrderId && (
          <Link
            href={`/commandes/${quote.convertedOrderId}`}
            className="ml-3 text-sm font-medium text-[#1e3a5f] hover:underline"
          >
            → Voir la commande {quote.convertedOrderId}
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1e3a5f]/10 text-[#1e3a5f]">
                {quote.client.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  {quote.client.name}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                  <Phone className="h-3.5 w-3.5" />
                  {quote.client.phone}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Date : {formatDate(quote.date)} · Valable jusqu&apos;au{" "}
                  {formatDate(quote.validUntil)}
                </p>
              </div>
            </div>
            {quote.note && (
              <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                {quote.note}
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
                {quote.lines.map((line, i) => (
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
                    Total devis
                  </td>
                  <td className="font-bold text-[#1e3a5f]">
                    {formatCurrency(quote.total)}
                  </td>
                </tr>
              </tfoot>
              </table>
            </TableScroll>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Récapitulatif">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Montant total</span>
                <span className="font-bold text-[#1e3a5f]">
                  {formatCurrency(quote.total)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Acompte suggéré (50 %)</span>
                <span className="font-medium text-emerald-600">
                  {formatCurrency(Math.round(quote.total * 0.5))}
                </span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="text-slate-500">Solde à la livraison</span>
                <span className="font-medium text-red-600">
                  {formatCurrency(
                    quote.total - Math.round(quote.total * 0.5)
                  )}
                </span>
              </div>
            </div>
          </Card>

          {canConvert && quote.status !== "converti" && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm font-medium text-emerald-900">
                Convertir en commande
              </p>
              <p className="mt-1 text-xs text-emerald-800/80">
                Crée une commande avec le même montant. L&apos;acompte sera
                encaissé à la création, le solde à la livraison.
              </p>
              <Button href="/commandes/nouvelle" className="mt-3 w-full">
                <ArrowRightLeft className="h-4 w-4" />
                Créer la commande
              </Button>
            </div>
          )}

          <Button variant="outline" href="/devis" className="w-full">
            Retour à la liste
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
