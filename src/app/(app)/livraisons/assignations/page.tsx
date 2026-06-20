"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { getAllUsers, type AppUser } from "@/lib/auth";
import {
  assignOrderToLivreur,
  getActiveAssignmentsWithOrders,
  getOrdersEligibleForTerrainAssignment,
  removeAssignment,
  suggestDeliveryAddress,
  type LivraisonAssignment,
} from "@/lib/deliveries";
import { getMergedOrders } from "@/lib/order-state";
import type { Order } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { LivreurInterfaceLink } from "@/components/delivery/LivreurInterfaceLink";
import {
  ArrowLeft,
  MapPin,
  Package,
  UserCheck,
  X,
  RefreshCw,
} from "lucide-react";

type ActiveItem = { order: Order; assignment: LivraisonAssignment };

export default function AssignationsPage() {
  const [eligible, setEligible] = useState<Order[]>([]);
  const [active, setActive] = useState<ActiveItem[]>([]);
  const [livreurs, setLivreurs] = useState<AppUser[]>([]);
  const [assigningOrder, setAssigningOrder] = useState<Order | null>(null);
  const [livreurEmail, setLivreurEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const refresh = useCallback(() => {
    const orders = getMergedOrders();
    setEligible(getOrdersEligibleForTerrainAssignment(orders));
    setActive(getActiveAssignmentsWithOrders(orders));
    setLivreurs(getAllUsers().filter((u) => u.role === "livreur"));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const livreurName = (email: string) =>
    livreurs.find((l) => l.email.toLowerCase() === email.toLowerCase())?.name ??
    email;

  const openAssignForm = (order: Order) => {
    setAssigningOrder(order);
    setLivreurEmail(livreurs[0]?.email ?? "");
    setAddress(suggestDeliveryAddress(order));
    setNotes(order.note ?? "");
    setError("");
    setMessage("");
  };

  const closeAssignForm = () => {
    setAssigningOrder(null);
    setError("");
  };

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningOrder) return;

    if (!livreurEmail.trim()) {
      setError("Choisissez un livreur.");
      return;
    }
    if (!address.trim()) {
      setError("L'adresse de livraison est obligatoire.");
      return;
    }

    assignOrderToLivreur({
      orderId: assigningOrder.id,
      livreurEmail: livreurEmail.trim(),
      address: address.trim(),
      notes: notes.trim() || undefined,
    });

    setMessage(
      `${assigningOrder.id} assignée à ${livreurName(livreurEmail)}.`
    );
    closeAssignForm();
    refresh();
  };

  const handleUnassign = (orderId: string) => {
    removeAssignment(orderId);
    setMessage(`Assignation retirée pour ${orderId}.`);
    refresh();
  };

  const handleReassign = (item: ActiveItem) => {
    openAssignForm(item.order);
    setLivreurEmail(item.assignment.livreurEmail);
    setAddress(item.assignment.address);
    setNotes(item.assignment.notes ?? "");
  };

  return (
    <AppLayout title="Assignations terrain">
      <Link
        href="/parametres"
        className="-mt-2 mb-4 inline-flex items-center gap-1 text-sm text-[#1e3a5f] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      <div className="mb-6 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-900">
        <strong>CEO :</strong> assignez les commandes <em>prêtes et soldées</em>{" "}
        à un livreur pour livraison terrain. Les commandes avec solde restant
        passent par le comptoir (
        <Link href="/livraisons" className="font-medium underline">
          livraisons comptoir
        </Link>
        ).{" "}
        <LivreurInterfaceLink variant="link" switchAccount className="ml-1" />
      </div>

      {message && (
        <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {message}
        </p>
      )}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">À assigner</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">
            {eligible.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">En cours (terrain)</p>
          <p className="mt-1 text-2xl font-bold text-[#1e3a5f]">
            {active.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Livreurs disponibles</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {livreurs.length}
          </p>
        </Card>
      </div>

      {assigningOrder && (
        <Card title={`Assigner ${assigningOrder.id}`} className="mb-6 border-[#1e3a5f]/20">
          <form onSubmit={handleAssign} className="space-y-4">
            <div className="rounded-lg bg-slate-50 p-3 text-sm">
              <p className="font-medium text-slate-900">
                {assigningOrder.client.name}
              </p>
              <p className="text-slate-500">{assigningOrder.client.phone}</p>
              <p className="mt-1 text-slate-600">
                {assigningOrder.lines.map((l) => l.product).join(", ")} ·{" "}
                {formatCurrency(assigningOrder.total)} (soldé)
              </p>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Livreur
              </label>
              {livreurs.length === 0 ? (
                <p className="text-sm text-amber-700">
                  Aucun livreur.{" "}
                  <Link
                    href="/parametres/utilisateurs"
                    className="font-medium underline"
                  >
                    Créer un compte
                  </Link>
                </p>
              ) : (
                <select
                  value={livreurEmail}
                  onChange={(e) => setLivreurEmail(e.target.value)}
                  required
                >
                  {livreurs.map((l) => (
                    <option key={l.email} value={l.email}>
                      {l.name} ({l.email})
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Adresse de livraison
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Adresse complète"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Instructions (optionnel)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="Ex. Appeler 30 min avant, remise au directeur…"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={livreurs.length === 0}>
                <UserCheck className="h-4 w-4" />
                Confirmer l&apos;assignation
              </Button>
              <Button type="button" variant="outline" onClick={closeAssignForm}>
                <X className="h-4 w-4" />
                Annuler
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card title="Commandes à assigner">
          {eligible.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              Aucune commande prête et soldée en attente d&apos;assignation.
            </p>
          ) : (
            <div className="space-y-3">
              {eligible.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#1e3a5f]">{order.id}</p>
                    <p className="font-medium text-slate-900">
                      {order.client.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {order.lines.map((l) => l.product).join(", ")}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Échéance : {formatDate(order.deadline ?? order.date)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    className="w-full shrink-0 sm:w-auto"
                    onClick={() => openAssignForm(order)}
                  >
                    <MapPin className="h-4 w-4" />
                    Assigner
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card title="Assignations en cours">
          {active.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              Aucune livraison terrain en cours.
            </p>
          ) : (
            <TableScroll>
              <table className="w-full min-w-[480px] text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-xs text-slate-500">
                    <th className="pb-2 pr-3">Commande</th>
                    <th className="pb-2 pr-3">Livreur</th>
                    <th className="pb-2 pr-3">Adresse</th>
                    <th className="pb-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {active.map((item) => (
                    <tr key={item.order.id}>
                      <td className="py-3 pr-3 align-top">
                        <p className="font-medium text-[#1e3a5f]">
                          {item.order.id}
                        </p>
                        <p className="text-slate-600">{item.order.client.name}</p>
                      </td>
                      <td className="py-3 pr-3 align-top">
                        <p className="font-medium text-slate-900">
                          {livreurName(item.assignment.livreurEmail)}
                        </p>
                        <p className="text-xs text-slate-400">
                          {formatDate(item.assignment.assignedAt)}
                        </p>
                      </td>
                      <td className="py-3 pr-3 align-top">
                        <p className="flex items-start gap-1 text-slate-600">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{item.assignment.address}</span>
                        </p>
                        {item.assignment.notes && (
                          <p className="mt-1 text-xs text-slate-400">
                            {item.assignment.notes}
                          </p>
                        )}
                      </td>
                      <td className="py-3 align-top">
                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            onClick={() => handleReassign(item)}
                            className="text-left text-xs font-medium text-[#1e3a5f] hover:underline"
                          >
                            Modifier
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUnassign(item.order.id)}
                            className="text-left text-xs text-red-600 hover:underline"
                          >
                            Retirer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableScroll>
          )}
        </Card>
      </div>

      {livreurs.length === 0 && (
        <Card className="mt-6">
          <div className="flex items-start gap-3 text-sm text-slate-600">
            <Package className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
            <p>
              Créez d&apos;abord un compte livreur dans{" "}
              <Link
                href="/parametres/utilisateurs"
                className="font-medium text-[#1e3a5f] underline"
              >
                Comptes livreurs
              </Link>{" "}
              avant d&apos;assigner des commandes.
            </p>
          </div>
        </Card>
      )}

      <div className="mt-6 flex justify-end">
        <Button type="button" variant="outline" onClick={refresh}>
          <RefreshCw className="h-4 w-4" />
          Actualiser
        </Button>
      </div>
    </AppLayout>
  );
}
