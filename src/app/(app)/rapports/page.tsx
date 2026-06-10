import { AppLayout } from "@/components/layout/AppLayout";
import { Card, KpiCard } from "@/components/ui/Card";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { topProducts } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function RapportsPage() {
  return (
    <AppLayout title="Rapports">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:gap-4">
        <div className="w-full sm:w-auto">
          <label className="mb-1 block text-xs font-medium text-slate-500">
            Du
          </label>
          <input type="date" className="w-full sm:w-auto" defaultValue="2024-01-01" />
        </div>
        <div className="w-full sm:w-auto">
          <label className="mb-1 block text-xs font-medium text-slate-500">
            Au
          </label>
          <input type="date" className="w-full sm:w-auto" defaultValue="2024-06-30" />
        </div>
        <button
          type="button"
          className="w-full rounded-lg bg-[#1e3a5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#162d4a] sm:w-auto"
        >
          Appliquer
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Chiffre d'affaires total" value={formatCurrency(9650000)} />
        <KpiCard label="Acomptes perçus" value={formatCurrency(3200000)} accent="green" />
        <KpiCard label="Soldes encaissés" value={formatCurrency(4100000)} />
        <KpiCard label="Nombre de commandes" value="147" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Évolution du chiffre d'affaires">
          <RevenueChart />
        </Card>

        <Card title="Top produits">
          <ul className="space-y-4">
            {topProducts.map((p, i) => (
              <li key={p.name} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1e3a5f]/10 text-xs font-bold text-[#1e3a5f]">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-slate-400">
                    {p.quantity.toLocaleString("fr-FR")} unités
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#1e3a5f]">
                  {formatCurrency(p.revenue)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </AppLayout>
  );
}
