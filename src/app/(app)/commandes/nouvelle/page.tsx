"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { clients, products } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";

interface LineRow {
  id: number;
  product: string;
  quantity: number;
  unitPrice: number;
}

export default function NouvelleCommandePage() {
  const [lines, setLines] = useState<LineRow[]>([
    { id: 1, product: products[0], quantity: 1000, unitPrice: 25 },
  ]);

  const total = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);

  const addLine = () => {
    setLines((prev) => [
      ...prev,
      {
        id: Date.now(),
        product: products[0],
        quantity: 1,
        unitPrice: 0,
      },
    ]);
  };

  const removeLine = (id: number) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  };

  const suggestedDeposit = Math.round(total * 0.5);

  return (
    <AppLayout title="Nouvelle commande">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          <strong>Workflow imprimerie :</strong> enregistrez la commande puis
          l&apos;acompte — le client paiera le solde à la livraison. Pas besoin
          d&apos;encaisser 100 % maintenant (contrairement à une caisse classique).
        </div>
        <Card title="Informations client">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Client
              </label>
              <select className="w-full">
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Téléphone
              </label>
              <input type="tel" defaultValue={clients[0].phone} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Date commande
              </label>
              <input type="date" defaultValue="2024-06-04" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Date limite
              </label>
              <input type="date" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Note / instructions
              </label>
              <textarea rows={3} placeholder="Spécifications, finitions..." />
            </div>
          </div>
        </Card>

        <Card title="Articles">
          <TableScroll>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Quantité</th>
                  <th>Prix unitaire</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {lines.map((line) => (
                  <tr key={line.id}>
                    <td>
                      <select
                        className="w-full min-w-[160px]"
                        value={line.product}
                        onChange={(e) =>
                          setLines((prev) =>
                            prev.map((l) =>
                              l.id === line.id
                                ? { ...l, product: e.target.value }
                                : l
                            )
                          )
                        }
                      >
                        {products.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input
                        type="number"
                        className="w-24"
                        value={line.quantity}
                        onChange={(e) =>
                          setLines((prev) =>
                            prev.map((l) =>
                              l.id === line.id
                                ? {
                                    ...l,
                                    quantity: Number(e.target.value),
                                  }
                                : l
                            )
                          )
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="w-28"
                        value={line.unitPrice}
                        onChange={(e) =>
                          setLines((prev) =>
                            prev.map((l) =>
                              l.id === line.id
                                ? {
                                    ...l,
                                    unitPrice: Number(e.target.value),
                                  }
                                : l
                            )
                          )
                        }
                      />
                    </td>
                    <td className="font-medium">
                      {formatCurrency(line.quantity * line.unitPrice)}
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => removeLine(line.id)}
                        className="text-slate-400 hover:text-red-600"
                        disabled={lines.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          <button
            type="button"
            onClick={addLine}
            className="mt-3 flex items-center gap-1 text-sm font-medium text-[#1e3a5f] hover:underline"
          >
            <Plus className="h-4 w-4" />
            Ajouter une ligne
          </button>
        </Card>

        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <p className="text-sm text-slate-500">Total commande</p>
            <p className="text-xl font-bold text-[#1e3a5f] sm:text-2xl">
              {formatCurrency(total)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Acompte suggéré (50 %) :{" "}
              <span className="font-medium text-emerald-700">
                {formatCurrency(suggestedDeposit)}
              </span>
              {" · "}
              Solde à la livraison :{" "}
              <span className="font-medium text-red-600">
                {formatCurrency(total - suggestedDeposit)}
              </span>
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:gap-3">
            <Button variant="outline" className="w-full sm:w-auto">
              Enregistrer en brouillon
            </Button>
            <Button className="w-full sm:w-auto">
              Enregistrer + encaisser l&apos;acompte
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
