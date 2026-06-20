"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getSession,
  logout,
  ROLE_LABELS,
  type Session,
  type UserRole,
} from "@/lib/auth";
import { getMergedOrders } from "@/lib/order-state";
import { getOrdersReadyForDeliveryWithBalance } from "@/lib/order-workflow";
import {
  getOrdersEligibleForTerrainAssignment,
  getTerrainOrdersForLivreur,
} from "@/lib/deliveries";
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
  LogOut,
  X,
  History,
  UserCog,
  MapPin,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  badge?: boolean;
  roles?: UserRole[];
};

const allNavItems: NavItem[] = [
  {
    href: "/",
    label: "Tableau de bord",
    shortLabel: "Accueil",
    icon: LayoutDashboard,
    roles: ["admin", "caisse", "production"],
  },
  {
    href: "/mes-livraisons",
    label: "Mes livraisons",
    shortLabel: "Livraisons",
    icon: MapPin,
    badge: true,
    roles: ["livreur"],
  },
  { href: "/clients", label: "Clients", shortLabel: "Clients", icon: Users, roles: ["admin", "caisse", "production"] },
  { href: "/commandes", label: "Commandes", shortLabel: "Commandes", icon: ShoppingCart, roles: ["admin", "caisse", "production"] },
  { href: "/devis", label: "Devis", shortLabel: "Devis", icon: FileText, roles: ["admin", "caisse", "production"] },
  { href: "/production", label: "Production", shortLabel: "Production", icon: Factory, roles: ["admin", "caisse", "production"] },
  {
    href: "/livraisons",
    label: "Livraisons comptoir (soldes)",
    shortLabel: "Comptoir",
    icon: Truck,
    badge: true,
    roles: ["admin", "caisse"],
  },
  {
    href: "/livraisons/assignations",
    label: "Assignations terrain",
    shortLabel: "Assigner",
    icon: UserCheck,
    badge: true,
    roles: ["admin"],
  },
  {
    href: "/livraisons/historique",
    label: "Historique livraisons",
    shortLabel: "Historique",
    icon: History,
    roles: ["admin"],
  },
  { href: "/paiements", label: "Paiements", shortLabel: "Paiements", icon: CreditCard, roles: ["admin", "caisse", "production"] },
  { href: "/caisse", label: "Caisse", shortLabel: "Caisse", icon: Wallet, roles: ["admin", "caisse"] },
  { href: "/produits", label: "Produits / Services", shortLabel: "Produits", icon: Package, roles: ["admin", "caisse", "production"] },
  { href: "/rapports", label: "Rapports", shortLabel: "Rapports", icon: BarChart3, roles: ["admin"] },
  {
    href: "/parametres",
    label: "Paramètres",
    shortLabel: "Paramètres",
    icon: Settings,
    roles: ["admin", "caisse", "production"],
  },
  {
    href: "/parametres/utilisateurs",
    label: "Comptes livreurs",
    shortLabel: "Livreurs",
    icon: UserCog,
    roles: ["admin"],
  },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    setSession(getSession());
  }, []);

  const mergedOrders = getMergedOrders();
  const comptoirCount = getOrdersReadyForDeliveryWithBalance(mergedOrders).length;
  const livreurCount = session
    ? getTerrainOrdersForLivreur(session.email, mergedOrders).length
    : 0;
  const assignationCount =
    session?.role === "admin"
      ? getOrdersEligibleForTerrainAssignment(mergedOrders).length
      : 0;

  const navItems = allNavItems.filter(
    (item) => session && item.roles?.includes(session.role)
  );

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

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
        "fixed left-0 top-0 z-50 flex h-screen w-72 max-w-[85vw] flex-col border-r border-white/5 bg-[var(--sidebar)] text-white shadow-2xl transition-transform duration-300 ease-out lg:w-64 lg:max-w-none lg:translate-x-0 lg:shadow-none",
        open ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="relative overflow-hidden px-5 py-5 sm:px-6">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--primary)]/20 blur-2xl" />
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--primary-light)] to-[var(--primary)] shadow-lg shadow-black/20">
              <Printer className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold tracking-tight">IMPRIMERIE</p>
              <p className="text-xs text-white/50">
                {session ? ROLE_LABELS[session.role] : "Gestion"}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Fermer le menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white/60 transition hover:bg-white/10 hover:text-white lg:hidden"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {navItems.map(({ href, label, shortLabel, icon: Icon, badge }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);
          const count =
            session?.role === "livreur"
              ? livreurCount
              : href === "/livraisons/assignations"
                ? assignationCount
                : comptoirCount;
          const showBadge = badge && count > 0;

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200",
                active
                  ? "bg-white/10 font-semibold text-white shadow-sm"
                  : "text-white/60 hover:bg-white/[0.06] hover:text-white"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[var(--accent)]" />
              )}
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  active ? "text-white" : "text-white/50 group-hover:text-white/80"
                )}
              />
              <span className="flex-1 truncate pl-1">
                <span className="lg:hidden">{shortLabel}</span>
                <span className="hidden lg:inline">{label}</span>
              </span>
              {showBadge && (
                <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[0.625rem] font-bold text-white shadow-sm">
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/8 p-4 sm:p-5">
        {session && (
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary-light)] to-[var(--primary)] text-sm font-bold">
              {session.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{session.name}</p>
              <p className="truncate text-xs text-white/45">{session.email}</p>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white/60 transition hover:bg-white/8 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </button>
        <p className="mt-3 text-center text-[0.625rem] uppercase tracking-widest text-white/25">
          Marquette v1.0
        </p>
      </div>
    </aside>
  );
}
