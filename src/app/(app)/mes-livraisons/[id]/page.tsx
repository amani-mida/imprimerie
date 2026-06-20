"use client";

import { notFound } from "next/navigation";
import { use, useEffect, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { DeliveryConfirmForm } from "@/components/delivery/DeliveryConfirmForm";
import { getAssignmentsForLivreur } from "@/lib/deliveries";
import { getSession } from "@/lib/auth";
import { getOrderById } from "@/lib/order-state";
import type { Order } from "@/lib/mock-data";
import { orders } from "@/lib/mock-data";

export default function MesLivraisonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [address, setAddress] = useState<string>("");

  useEffect(() => {
    const session = getSession();
    if (!session) return;
    setOrder(getOrderById(id) ?? null);
    const assignment = getAssignmentsForLivreur(session.email).find(
      (a) => a.orderId === id
    );
    setAddress(assignment?.address ?? "");
  }, [id]);

  if (!orders.find((o) => o.id === id)) notFound();
  if (!order) {
    return (
      <AppLayout title="Livraison terrain">
        <p className="text-sm text-slate-500">Chargement…</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout title={`Livraison terrain — ${order.id}`}>
      <div className="mx-auto max-w-2xl">
        <DeliveryConfirmForm
          order={order}
          type="terrain"
          address={address}
          redirectTo="/mes-livraisons"
        />
      </div>
    </AppLayout>
  );
}
