"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  canAccessPath,
  getDefaultHomeForRole,
  getSession,
  isAuthenticated,
} from "@/lib/auth";
import { Printer } from "lucide-react";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      const redirect = encodeURIComponent(pathname);
      router.replace(`/login?redirect=${redirect}`);
      return;
    }

    const session = getSession();
    if (!session) return;

    if (!canAccessPath(session.role, pathname)) {
      router.replace(getDefaultHomeForRole(session.role));
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f2f5]">
        <div className="flex flex-col items-center gap-3 text-[#1e3a5f]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1e3a5f]/10">
            <Printer className="h-6 w-6 animate-pulse" />
          </div>
          <p className="text-sm text-slate-500">Chargement...</p>
        </div>
      </div>
    );
  }

  return children;
}
