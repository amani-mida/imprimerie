import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TableScroll } from "@/components/ui/TableScroll";
import { products } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Plus } from "lucide-react";

const prices: Record<string, number> = {
  "Flyers A5": 25,
  "Cartes de visite": 150,
  "Affiches A3": 2500,
  "Brochures A4": 800,
  Banderoles: 45000,
  "Menus restaurant": 500,
  Enveloppes: 75,
  Tampons: 12000,
};

export default function ProduitsPage() {
  return (
    <AppLayout
      title="Produits / Services"
      action={
        <Button>
          <Plus className="h-4 w-4" />
          Ajouter un produit
        </Button>
      }
    >
      <Card>
        <TableScroll>
          <table className="data-table">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Prix unitaire (FCFA)</th>
              <th>Unité</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p}>
                <td className="font-medium">{p}</td>
                <td>{formatCurrency(prices[p] ?? 0)}</td>
                <td className="text-slate-500">pièce</td>
              </tr>
            ))}
          </tbody>
          </table>
        </TableScroll>
      </Card>
    </AppLayout>
  );
}
