import { Suspense } from "react";
import { Printer, Sparkles } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "Connexion — IMPRIMERIE",
};

function LoginFormFallback() {
  return (
    <div className="w-full max-w-md animate-pulse space-y-4">
      <div className="h-8 w-48 rounded-xl bg-slate-200" />
      <div className="h-4 w-64 rounded-lg bg-slate-100" />
      <div className="mt-8 h-11 rounded-xl bg-slate-100" />
      <div className="h-11 rounded-xl bg-slate-100" />
      <div className="h-11 rounded-xl bg-slate-200" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      <aside className="relative hidden w-[48%] max-w-2xl flex-col justify-between overflow-hidden bg-[var(--sidebar)] p-10 text-white lg:flex xl:p-14">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[var(--primary)]/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[var(--accent)]/15 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary-light)] to-[var(--primary)] shadow-xl shadow-black/30">
              <Printer className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight">IMPRIMERIE</p>
              <p className="text-sm text-white/50">Côte d&apos;Ivoire · FCFA</p>
            </div>
          </div>
        </div>

        <div className="relative space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/70 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
            Maquette interactive v1
          </div>
          <h2 className="text-4xl font-bold leading-[1.15] tracking-tight xl:text-5xl">
            Pilotez commandes, production et encaissements.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-white/60">
            Acomptes, soldes à la livraison, signature terrain — le workflow
            pensé pour les imprimeries.
          </p>
          <ul className="space-y-4">
            {[
              "Paiement différé : acompte puis solde à la remise",
              "Livraison comptoir & terrain avec signature",
              "Devis, commandes et caisse intégrés",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/75">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-white/30">Marquette v1.0 — démonstration</p>
      </aside>

      <main className="relative flex flex-1 flex-col items-center justify-center bg-[var(--background)] px-6 py-12 sm:px-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden lg:left-[48%]">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[var(--primary)]/5 blur-3xl" />
        </div>
        <div className="relative w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
          <Suspense fallback={<LoginFormFallback />}>
            <LoginForm />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
