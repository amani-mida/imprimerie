"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { getSession, isAdmin } from "@/lib/auth";
import { LivreurInterfaceLink } from "@/components/delivery/LivreurInterfaceLink";
import { Truck, History, UserCheck } from "lucide-react";

export function AdminSettingsLinks() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(isAdmin(getSession()));
  }, []);

  if (!show) return null;

  return (
    <Card title="Administration (CEO)">
      <div className="space-y-3">
        <Link
          href="/parametres/utilisateurs"
          className="flex items-center gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-[#1e3a5f]/30 hover:bg-slate-50"
        >
          <Truck className="h-5 w-5 text-[#1e3a5f]" />
          <div>
            <p className="font-medium text-slate-900">Comptes livreurs</p>
            <p className="text-xs text-slate-500">
              Créer des accès livraison terrain uniquement
            </p>
          </div>
        </Link>
        <Link
          href="/livraisons/assignations"
          className="flex items-center gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-[#1e3a5f]/30 hover:bg-slate-50"
        >
          <UserCheck className="h-5 w-5 text-[#1e3a5f]" />
          <div>
            <p className="font-medium text-slate-900">Assignations terrain</p>
            <p className="text-xs text-slate-500">
              Affecter les commandes soldées à un livreur
            </p>
          </div>
        </Link>
        <Link
          href="/livraisons/historique"
          className="flex items-center gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-[#1e3a5f]/30 hover:bg-slate-50"
        >
          <History className="h-5 w-5 text-[#1e3a5f]" />
          <div>
            <p className="font-medium text-slate-900">
              Historique des livraisons
            </p>
            <p className="text-xs text-slate-500">
              Qui a livré quoi — comptoir et terrain
            </p>
          </div>
        </Link>
        <LivreurInterfaceLink variant="card" switchAccount />
      </div>
    </Card>
  );
}
