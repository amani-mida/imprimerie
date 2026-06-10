import type { Order, OrderStatus } from "@/lib/mock-data";

export type PaymentPhase =
  | "non_paye"
  | "acompte_partiel"
  | "acompte_ok"
  | "solde_a_livraison"
  | "solde";

export const paymentPhaseLabels: Record<PaymentPhase, string> = {
  non_paye: "Aucun paiement",
  acompte_partiel: "Acompte partiel",
  acompte_ok: "Acompte versé",
  solde_a_livraison: "Solde à percevoir à la livraison",
  solde: "Commande soldée",
};

export function getBalance(order: Order): number {
  return Math.max(0, order.total - order.paid);
}

export function getPaymentPhase(order: Order): PaymentPhase {
  const balance = getBalance(order);
  if (balance <= 0) return "solde";
  if (order.paid <= 0) return "non_paye";
  if (order.paid < order.total * 0.5) return "acompte_partiel";
  if (order.status === "pret" || order.status === "livre") {
    return "solde_a_livraison";
  }
  return "acompte_ok";
}

export interface WorkflowStep {
  id: string;
  label: string;
  description: string;
  state: "done" | "current" | "upcoming" | "skipped";
}

function getCurrentStepIndex(order: Order): number {
  if (order.status === "annule") return -1;
  if (order.status === "brouillon") return 0;
  if (order.paid <= 0) return 1;
  if (order.status === "en_attente" || order.status === "en_production") return 2;
  if (order.status === "pret") return 3;
  if (order.status === "livre") return 4;
  return 0;
}

export function getWorkflowSteps(order: Order): WorkflowStep[] {
  const balance = getBalance(order);
  const hasDeposit = order.paid > 0;
  const isCancelled = order.status === "annule";
  const isDelivered = order.status === "livre";
  const currentIdx = getCurrentStepIndex(order);
  const balanceCollected = isDelivered && balance <= 0;

  const resolveState = (index: number): WorkflowStep["state"] => {
    if (isCancelled) return "skipped";
    if (index < currentIdx) return "done";
    if (index > currentIdx) return "upcoming";
    if (index === 4 && isDelivered && balance > 0) return "current";
    if (index === 4 && balanceCollected) return "done";
    return "current";
  };

  const stepDefs = [
    {
      id: "commande",
      label: "Commande enregistrée",
      description: "Le client passe commande, le montant total est fixé.",
    },
    {
      id: "acompte",
      label: "Acompte reçu",
      description: hasDeposit
        ? `${order.paid.toLocaleString("fr-FR")} FCFA déjà encaissés — pas un paiement comptoir unique.`
        : "Le client verse une avance ; la commande reste ouverte.",
    },
    {
      id: "production",
      label: "En production",
      description: "Travaux lancés pendant que le solde reste à encaisser.",
    },
    {
      id: "pret",
      label: "Prête à livrer",
      description:
        balance > 0
          ? `Solde de ${balance.toLocaleString("fr-FR")} FCFA à percevoir à la remise.`
          : "Commande terminée, en attente de remise au client.",
    },
    {
      id: "livraison",
      label: "Livrée — solde encaissé",
      description: isDelivered
        ? balanceCollected
          ? "Le client a réglé le reliquat à la livraison."
          : "Livraison effectuée — solde en attente."
        : "Le client revient payer le solde quand il récupère les impressions.",
    },
  ];

  return stepDefs.map((step, index) => ({
    ...step,
    state: resolveState(index),
  }));
}

export function getOrdersReadyForDeliveryWithBalance(orders: Order[]): Order[] {
  return orders.filter(
    (o) => o.status === "pret" && getBalance(o) > 0
  );
}

export function getTotalOutstanding(orders: Order[]): number {
  return orders
    .filter((o) => o.status !== "annule" && o.status !== "livre")
    .reduce((sum, o) => sum + getBalance(o), 0);
}

export function getTotalDueAtDelivery(orders: Order[]): number {
  return getOrdersReadyForDeliveryWithBalance(orders).reduce(
    (sum, o) => sum + getBalance(o),
    0
  );
}
