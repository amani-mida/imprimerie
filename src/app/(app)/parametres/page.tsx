import { AppLayout } from "@/components/layout/AppLayout";
import { AdminSettingsLinks } from "@/components/admin/AdminSettingsLinks";
import { Card } from "@/components/ui/Card";

export default function ParametresPage() {
  return (
    <AppLayout title="Paramètres">
      <div className="mx-auto max-w-2xl space-y-6">
        <AdminSettingsLinks />
        <Card title="Informations imprimerie">
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Nom de l&apos;entreprise
              </label>
              <input type="text" defaultValue="IMPRIMERIE" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Adresse
              </label>
              <input type="text" placeholder="Adresse de l'imprimerie" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Téléphone
              </label>
              <input type="tel" defaultValue="+225 27 20 00 00 00" />
            </div>
          </div>
        </Card>
        <Card title="Préférences">
          <div className="space-y-3 text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              Demander un acompte à la création de commande
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              Impression automatique du reçu après paiement
            </label>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
