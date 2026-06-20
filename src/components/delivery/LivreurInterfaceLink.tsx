"use client";

import { useRouter } from "next/navigation";
import { login, logout } from "@/lib/auth";
import { demoEmail } from "@/lib/branding";
import { Button } from "@/components/ui/Button";
import { MapPin, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const LIVREUR_EMAIL = demoEmail("livreur");
const LIVREUR_PASSWORD = "livreur123";

type Variant = "button" | "link" | "card";

interface LivreurInterfaceLinkProps {
  variant?: Variant;
  switchAccount?: boolean;
  className?: string;
}

export function LivreurInterfaceLink({
  variant = "button",
  switchAccount = false,
  className,
}: LivreurInterfaceLinkProps) {
  const router = useRouter();

  const openLivreurInterface = () => {
    if (switchAccount) logout();
    const session = login(LIVREUR_EMAIL, LIVREUR_PASSWORD);
    if (session) router.push("/mes-livraisons");
  };

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={openLivreurInterface}
        className={cn(
          "inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline",
          className
        )}
      >
        <MapPin className="h-4 w-4" />
        Voir l&apos;interface livreur
        <ExternalLink className="h-3.5 w-3.5 opacity-60" />
      </button>
    );
  }

  if (variant === "card") {
    return (
      <button
        type="button"
        onClick={openLivreurInterface}
        className={cn(
          "flex w-full items-center gap-3 rounded-xl border border-orange-200/80 bg-gradient-to-r from-orange-50 to-amber-50/50 p-4 text-left transition-all hover:border-orange-300 hover:shadow-md",
          className
        )}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm">
          <MapPin className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-slate-900">Interface livreur</p>
          <p className="text-xs text-slate-500">
            Mes livraisons terrain & signature
          </p>
        </div>
        <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-slate-400" />
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      className={cn("w-full", className)}
      onClick={openLivreurInterface}
    >
      <MapPin className="h-4 w-4" />
      Interface livreur
    </Button>
  );
}
