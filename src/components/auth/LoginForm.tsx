"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  DEMO_USERS,
  getDefaultHomeForRole,
  getSession,
  isAuthenticated,
  login,
  ROLE_LABELS,
  type UserRole,
} from "@/lib/auth";
import { Button } from "@/components/ui/Button";
import { LivreurInterfaceLink } from "@/components/delivery/LivreurInterfaceLink";
import { cn } from "@/lib/utils";
import { Eye, EyeOff, LogIn, Printer } from "lucide-react";

const roleChipColors: Record<UserRole, string> = {
  admin: "bg-violet-100 text-violet-700",
  caisse: "bg-blue-100 text-blue-700",
  production: "bg-slate-100 text-slate-600",
  livreur: "bg-orange-100 text-orange-700",
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      const session = getSession();
      const home = session ? getDefaultHomeForRole(session.role) : "/";
      router.replace(
        redirectTo !== "/" && redirectTo.startsWith("/") ? redirectTo : home
      );
    }
  }, [router, redirectTo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const session = login(email, password);
    if (!session) {
      setError("Email ou mot de passe incorrect.");
      setLoading(false);
      return;
    }

    const home = getDefaultHomeForRole(session.role);
    const target =
      redirectTo !== "/" && redirectTo.startsWith("/")
        ? redirectTo
        : home;
    router.push(target);
  };

  const quickLogin = (demoEmail: string, demoPassword: string) => {
    setError("");
    setLoading(true);
    const session = login(demoEmail, demoPassword);
    if (!session) {
      setError("Connexion impossible.");
      setLoading(false);
      return;
    }
    router.push(getDefaultHomeForRole(session.role));
  };

  return (
    <div className="w-full">
      <div className="mb-8 lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
            <Printer className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">IMPRIMERIE</p>
            <p className="text-xs text-slate-500">Côte d&apos;Ivoire</p>
          </div>
        </div>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-slate-900">
        Connexion
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Accédez à votre espace de gestion.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {error && (
          <div className="rounded-xl border border-red-200/80 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@imprimerie.ci"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label={showPassword ? "Masquer" : "Afficher"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          <LogIn className="h-4 w-4" />
          {loading ? "Connexion..." : "Se connecter"}
        </Button>
      </form>

      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Accès rapide démo
        </p>
        <ul className="mt-3 space-y-2">
          {DEMO_USERS.map((user) => (
            <li key={user.email}>
              <button
                type="button"
                onClick={() => quickLogin(user.email, user.password)}
                disabled={loading}
                className="group flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/50 px-4 py-3 text-left transition-all duration-200 hover:border-[var(--primary)]/20 hover:bg-white hover:shadow-md disabled:opacity-50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[var(--primary)] shadow-sm ring-1 ring-slate-200/80">
                  {user.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-800">
                      {user.name}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-wide",
                        roleChipColors[user.role]
                      )}
                    >
                      {ROLE_LABELS[user.role].split(" ")[0]}
                    </span>
                  </div>
                  <span className="mt-0.5 block truncate text-xs text-slate-400">
                    {user.email}
                  </span>
                </div>
                <LogIn className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-[var(--primary)]" />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 border-t border-slate-100 pt-4">
          <LivreurInterfaceLink />
        </div>
      </div>
    </div>
  );
}
