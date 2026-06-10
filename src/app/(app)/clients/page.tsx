import Link from "next/link";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { clients } from "@/lib/mock-data";
import { Plus, Phone } from "lucide-react";

export default function ClientsPage() {
  return (
    <AppLayout
      title="Clients"
      action={
        <Button variant="outline" href="/clients/nouveau">
          <Plus className="h-4 w-4" />
          Nouveau client
        </Button>
      }
    >
      <Card>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client) => (
            <Link
              key={client.id}
              href={`/clients/${client.id}`}
              className="rounded-xl border border-slate-100 p-4 transition hover:border-[#1e3a5f]/30 hover:shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e3a5f]/10 font-bold text-[#1e3a5f]">
                {client.name.charAt(0)}
              </div>
              <h3 className="mt-3 font-semibold">{client.name}</h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <Phone className="h-3.5 w-3.5" />
                {client.phone}
              </p>
            </Link>
          ))}
        </div>
      </Card>
    </AppLayout>
  );
}
