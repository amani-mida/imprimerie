import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <AppLayout title="Page introuvable">
      <div className="mx-auto max-w-md py-16 text-center">
        <p className="text-6xl font-bold text-[#1e3a5f]/20">404</p>
        <h2 className="mt-4 text-xl font-semibold text-slate-900">
          Cette page n&apos;existe pas
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          La route demandée n&apos;est pas disponible dans cette marquette.
        </p>
        <Button href="/" className="mt-6">
          Retour au tableau de bord
        </Button>
      </div>
    </AppLayout>
  );
}
