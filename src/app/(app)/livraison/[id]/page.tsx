"use client";

import { notFound } from "next/navigation";
import { use, useRef, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { orders } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Check } from "lucide-react";

export default function LivraisonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  const balance = order.total - order.paid;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fullPayment, setFullPayment] = useState(false);
  const [signed, setSigned] = useState(false);

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setSigned(false);
    }
  };

  return (
    <AppLayout title={`Livraison — ${order.id}`}>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-900">
          <strong>Moment clé :</strong> le client avait versé un acompte à la
          commande. C&apos;est maintenant, à la remise des impressions, qu&apos;il
          règle le solde de{" "}
          <strong>{formatCurrency(balance)}</strong> — c&apos;est ce que les
          logiciels de caisse ne suivent pas bien.
        </div>
        <Card>
          <h3 className="font-semibold text-slate-900">{order.client.name}</h3>
          <p className="text-sm text-slate-500">{order.client.phone}</p>
          <p className="mt-2 text-sm">
            Date de livraison :{" "}
            <span className="font-medium">
              {formatDate(order.deadline ?? order.date)}
            </span>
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
              <p className="text-xs text-slate-500">À encaisser</p>
              <p className="font-bold text-red-600">
                {formatCurrency(balance)}
              </p>
            </div>
          </div>
        </Card>

        <Card title="Confirmation de livraison">
          <label className="mb-6 flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={fullPayment}
              onChange={(e) => setFullPayment(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            <span className="text-sm">
              Paiement intégral reçu à la livraison
            </span>
          </label>

          <p className="mb-2 text-xs font-medium text-slate-500">
            Signature du client
          </p>
          <div className="relative rounded-lg border-2 border-dashed border-slate-200 bg-slate-50">
            <canvas
              ref={canvasRef}
              width={500}
              height={160}
              className="w-full cursor-crosshair rounded-lg"
              onMouseDown={(e) => {
                const canvas = canvasRef.current;
                if (!canvas) return;
                const ctx = canvas.getContext("2d");
                if (!ctx) return;
                const rect = canvas.getBoundingClientRect();
                const scaleX = canvas.width / rect.width;
                const scaleY = canvas.height / rect.height;
                ctx.strokeStyle = "#1e3a5f";
                ctx.lineWidth = 2;
                ctx.lineCap = "round";

                const draw = (ev: MouseEvent) => {
                  ctx.lineTo(
                    (ev.clientX - rect.left) * scaleX,
                    (ev.clientY - rect.top) * scaleY
                  );
                  ctx.stroke();
                  setSigned(true);
                };

                ctx.beginPath();
                ctx.moveTo(
                  (e.clientX - rect.left) * scaleX,
                  (e.clientY - rect.top) * scaleY
                );
                const up = () => {
                  canvas.removeEventListener("mousemove", draw);
                  window.removeEventListener("mouseup", up);
                };
                canvas.addEventListener("mousemove", draw);
                window.addEventListener("mouseup", up);
              }}
            />
            {!signed && (
              <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-slate-300">
                Signez ici
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={clearSignature}
            className="mt-2 text-xs text-slate-500 hover:text-slate-700"
          >
            Effacer la signature
          </button>

          <Button className="mt-6 w-full" disabled={!signed}>
            <Check className="h-4 w-4" />
            Confirmer la livraison
          </Button>
        </Card>
      </div>
    </AppLayout>
  );
}
