"use client";

import { notFound } from "next/navigation";
import { use, useEffect, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { DeliveryConfirmForm } from "@/components/delivery/DeliveryConfirmForm";
import { getOrderById } from "@/lib/order-state";
import type { Order } from "@/lib/mock-data";
import { orders } from "@/lib/mock-data";

export default function LivraisonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrder(getOrderById(id) ?? null);
  }, [id]);

  if (!orders.find((o) => o.id === id)) notFound();
  if (!order) {
    return (
      <AppLayout title="Livraison comptoir">
        <p className="text-sm text-slate-500">Chargement…</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout title={`Livraison comptoir — ${order.id}`}>
      <div className="mx-auto max-w-2xl">
        <DeliveryConfirmForm
          order={order}
          type="comptoir"
          redirectTo="/livraisons"
        />
      </div>
    </AppLayout>
  );
}
