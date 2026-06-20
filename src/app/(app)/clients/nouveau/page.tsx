import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function NouveauClientPage() {
  return (
    <AppLayout title="Nouveau client">
      <div className="mx-auto max-w-2xl">
        <Card title="Informations">
          <form className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Nom / Raison sociale
              </label>
              <input type="text" placeholder="Ex. Société Alpha" />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">
                  Téléphone
                </label>
                <input type="tel" placeholder="+225 07 00 00 00 00" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">
                  Email
                </label>
                <input type="email" placeholder="contact@entreprise.sn" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Adresse
              </label>
              <input type="text" placeholder="Adresse du client" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Notes
              </label>
              <textarea rows={3} placeholder="Préférences, contacts..." />
            </div>
            <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:gap-3">
              <Button variant="outline" href="/clients" className="w-full sm:w-auto">
                Annuler
              </Button>
              <Button type="submit" className="w-full sm:w-auto">
                Enregistrer le client
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </AppLayout>
  );
}
