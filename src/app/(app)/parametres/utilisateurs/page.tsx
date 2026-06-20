"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  addLivreurAccount,
  getAllUsers,
  getSession,
  ROLE_LABELS,
  type AppUser,
} from "@/lib/auth";
import { ArrowLeft, UserPlus, Truck } from "lucide-react";

export default function UtilisateursPage() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const refresh = () => setUsers(getAllUsers());

  useEffect(() => {
    refresh();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    const session = getSession();
    if (!session) return;

    const result = addLivreurAccount({ name, email, password }, session.email);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setMessage(`Compte livreur créé pour ${email}`);
    setName("");
    setEmail("");
    setPassword("");
    refresh();
  };

  const livreurs = users.filter((u) => u.role === "livreur");

  return (
    <AppLayout title="Comptes livreurs">
      <Link
        href="/parametres"
        className="-mt-2 mb-4 inline-flex items-center gap-1 text-sm text-[#1e3a5f] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      <p className="mb-6 text-sm text-slate-600">
        En tant que CEO, créez des comptes <strong>livreur</strong> : accès
        uniquement à « Mes livraisons terrain » (signature sur place — lien
        client en v2).
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card title="Nouveau compte livreur">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            {message && (
              <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {message}
              </p>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Nom complet
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Ibrahima Sow"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Email de connexion
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="livreur@exemple.ci"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Mot de passe initial
              </label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de passe"
                required
              />
            </div>
            <Button type="submit" className="w-full sm:w-auto">
              <UserPlus className="h-4 w-4" />
              Créer le compte livreur
            </Button>
          </form>
        </Card>

        <Card title="Livreurs actifs">
          {livreurs.length === 0 ? (
            <p className="text-sm text-slate-400">Aucun livreur.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {livreurs.map((u) => (
                <li
                  key={u.email}
                  className="flex items-center gap-3 py-3 first:pt-0"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e3a5f]/10 text-[#1e3a5f]">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900">{u.name}</p>
                    <p className="truncate text-sm text-slate-500">{u.email}</p>
                    <p className="text-xs text-slate-400">
                      {ROLE_LABELS.livreur}
                      {u.createdBy ? " · ajouté par CEO" : " · compte démo"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </AppLayout>
  );
}
