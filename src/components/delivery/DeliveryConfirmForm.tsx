"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SignaturePad } from "@/components/ui/SignaturePad";
import { getSession } from "@/lib/auth";
import {
  recordDelivery,
  type DeliveryType,
  getOrderBalance,
} from "@/lib/deliveries";
import { setOrderPaid, setOrderStatus } from "@/lib/order-state";
import type { Order } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Check, MapPin } from "lucide-react";

interface DeliveryConfirmFormProps {
  order: Order;
  type: DeliveryType;
  address?: string;
  redirectTo: string;
}

export function DeliveryConfirmForm({
  order,
  type,
  address,
  redirectTo,
}: DeliveryConfirmFormProps) {
  const router = useRouter();
  const balance = getOrderBalance(order);
  const isPrepaid = balance <= 0;
  const [fullPayment, setFullPayment] = useState(false);
  const [signed, setSigned] = useState(false);
  const proofType: "signature_tablette" | "signature_import" =
    "signature_tablette";
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const canSubmit = signed && (balance <= 0 || fullPayment);

  const handleConfirm = () => {
    const session = getSession();
    if (!session || !signed) return;

    setSubmitting(true);

    const collected =
      type === "comptoir" && balance > 0 && fullPayment ? balance : 0;

    if (collected > 0) {
      setOrderPaid(order.id, order.paid + collected);
    } else if (isPrepaid) {
      setOrderPaid(order.id, order.total);
    }

    setOrderStatus(order.id, "livre");

    recordDelivery({
      orderId: order.id,
      clientName: order.client.name,
      type,
      deliveredByEmail: session.email,
      deliveredByName: session.name,
      deliveredByRole: session.role,
      completedAt: new Date().toISOString(),
      proofType,
      balanceCollected: collected,
      address:
        address ??
        (type === "comptoir" ? "Comptoir — imprimerie" : undefined),
    });

    setDone(true);
    setTimeout(() => router.push(redirectTo), 1200);
  };

  if (done) {
    return (
      <Card className="border-emerald-200 bg-emerald-50 text-center">
        <Check className="mx-auto h-10 w-10 text-emerald-600" />
        <p className="mt-3 font-semibold text-emerald-900">
          Livraison confirmée
        </p>
        <p className="mt-1 text-sm text-emerald-700">
          Bon de livraison enregistré — redirection…
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {type === "comptoir" && balance > 0 && (
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-900">
          <strong>Remise au comptoir :</strong> le client règle le solde de{" "}
          <strong>{formatCurrency(balance)}</strong> à la récupération des
          impressions.
        </div>
      )}

      {type === "terrain" && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
          <strong>Livraison terrain :</strong> remettez les impressions au
          client, puis faites-le signer sur cet appareil (ou importez une photo
          du bon signé).
          {isPrepaid && (
            <span className="mt-1 block font-medium text-emerald-800">
              Commande déjà soldée — confirmation de réception uniquement.
            </span>
          )}
        </div>
      )}

      <Card>
        <h3 className="font-semibold text-slate-900">{order.client.name}</h3>
        <p className="text-sm text-slate-500">{order.client.phone}</p>
        {address && (
          <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1e3a5f]" />
            {address}
          </p>
        )}
        <p className="mt-2 text-sm text-slate-500">
          Échéance : {formatDate(order.deadline ?? order.date)}
        </p>
      </Card>

      <Card title="Statut paiement">
        <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Total</p>
            <p className="font-bold">{formatCurrency(order.total)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Payé</p>
            <p className="font-bold text-emerald-600">
              {formatCurrency(order.paid)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">
              {balance > 0 ? "À encaisser" : "Solde"}
            </p>
            <p
              className={
                balance > 0
                  ? "font-bold text-red-600"
                  : "font-bold text-emerald-600"
              }
            >
              {balance > 0 ? formatCurrency(balance) : "Soldé"}
            </p>
          </div>
        </div>
      </Card>

      <Card title="Bon de livraison — signature client">
        <p className="-mt-2 mb-4 text-xs text-slate-500">
          Présentez l&apos;appareil au client pour qu&apos;il signe, ou
          importez une photo du bon papier signé.
        </p>

        {balance > 0 && (
          <label className="mb-6 flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={fullPayment}
              onChange={(e) => setFullPayment(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            <span className="text-sm">
              Paiement intégral reçu à la livraison ({formatCurrency(balance)})
            </span>
          </label>
        )}

        <SignaturePad onSignedChange={setSigned} />

        <Button
          className="mt-6 w-full"
          disabled={!canSubmit || submitting}
          onClick={handleConfirm}
        >
          <Check className="h-4 w-4" />
          {submitting ? "Enregistrement…" : "Confirmer la livraison"}
        </Button>
      </Card>
    </div>
  );
}
