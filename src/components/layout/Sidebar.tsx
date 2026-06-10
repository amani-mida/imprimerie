"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { orders } from "@/lib/mock-data";
import { getOrdersReadyForDeliveryWithBalance } from "@/lib/order-workflow";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  FileText,
  Factory,
  CreditCard,
  Truck,
  Wallet,
  Package,
  BarChart3,
  Settings,
  Printer,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems: {
  href: string;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  badge?: boolean;
}[] = [
  { href: "/", label: "Tableau de bord", shortLabel: "Accueil", icon: LayoutDashboard },
  { href: "/clients", label: "Clients", shortLabel: "Clients", icon: Users },
  { href: "/commandes", label: "Commandes", shortLabel: "Commandes", icon: ShoppingCart },
  { href: "/devis", label: "Devis", shortLabel: "Devis", icon: FileText },
  { href: "/production", label: "Production", shortLabel: "Production", icon: Factory },
  {
    href: "/livraisons",
    label: "Livraisons (soldes)",
    shortLabel: "Livraisons",
    icon: Truck,
    badge: true,
  },
  { href: "/paiements", label: "Paiements", shortLabel: "Paiements", icon: CreditCard },
  { href: "/caisse", label: "Caisse", shortLabel: "Caisse", icon: Wallet },
  { href: "/produits", label: "Produits / Services", shortLabel: "Produits", icon: Package },
  { href: "/rapports", label: "Rapports", shortLabel: "Rapports", icon: BarChart3 },
  { href: "/parametres", label: "Paramètres", shortLabel: "Paramètres", icon: Settings },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const deliveryCount = getOrdersReadyForDeliveryWithBalance(orders).length;

  useEffect(() => {
    onClose?.();
  }, [pathname, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-50 flex h-screen w-72 max-w-[85vw] flex-col bg-[#1a2b4a] text-white transition-transform duration-300 ease-in-out lg:w-64 lg:max-w-none lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
            <Printer className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-bold tracking-wide">IMPRIMERIE</p>
            <p className="text-xs text-white/60">Gestion & production</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Fermer le menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {navItems.map(({ href, label, shortLabel, icon: Icon, badge }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);
          const showBadge = badge && deliveryCount > 0;

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-white/15 font-medium text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="flex-1 truncate">
                <span className="lg:hidden">{shortLabel}</span>
                <span className="hidden lg:inline">{label}</span>
              </span>
              {showBadge && (
                <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">
                  {deliveryCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-4 py-4 sm:px-6">
        <p className="text-xs text-white/50">Marquette v1.0</p>
      </div>
    </aside>
  );
}
