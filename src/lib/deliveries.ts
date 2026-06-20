import type { UserRole } from "@/lib/auth";
import { demoEmail } from "@/lib/branding";
import type { Order } from "@/lib/mock-data";
import { getEffectivePaid, getEffectiveStatus } from "@/lib/order-state";

export type DeliveryType = "comptoir" | "terrain";
export type ProofType = "signature_tablette" | "signature_import";

export interface DeliveryRecord {
  id: string;
  orderId: string;
  clientName: string;
  type: DeliveryType;
  deliveredByEmail: string;
  deliveredByName: string;
  deliveredByRole: UserRole;
  completedAt: string;
  proofType: ProofType;
  balanceCollected: number;
  address?: string;
}

export interface LivraisonAssignment {
  orderId: string;
  livreurEmail: string;
  address: string;
  assignedAt: string;
  notes?: string;
}

const HISTORY_KEY = "imprimerie_delivery_history";
const ASSIGNMENTS_KEY = "imprimerie_delivery_assignments";

export const INITIAL_ASSIGNMENTS: LivraisonAssignment[] = [
  {
    orderId: "CMD-2024-0058",
    livreurEmail: demoEmail("livreur"),
    address: "Clinique Santé+, Cocody",
    assignedAt: "2024-06-04T08:00:00",
    notes: "Appeler 30 min avant — déjà soldé",
  },
  {
    orderId: "CMD-2024-0059",
    livreurEmail: demoEmail("livreur"),
    address: "École Les Étoiles, Yopougon",
    assignedAt: "2024-06-04T09:30:00",
    notes: "Remise au directeur",
  },
];

export const INITIAL_DELIVERY_HISTORY: DeliveryRecord[] = [
  {
    id: "del-demo-1",
    orderId: "CMD-2024-0053",
    clientName: "École Les Étoiles",
    type: "comptoir",
    deliveredByEmail: demoEmail("caisse"),
    deliveredByName: "Aya Koné",
    deliveredByRole: "caisse",
    completedAt: "2024-05-28T16:45:00",
    proofType: "signature_tablette",
    balanceCollected: 240000,
    address: "Comptoir — imprimerie",
  },
];

function seedIfNeeded(): void {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(ASSIGNMENTS_KEY)) {
    localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(INITIAL_ASSIGNMENTS));
  }
  if (!localStorage.getItem(HISTORY_KEY)) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(INITIAL_DELIVERY_HISTORY));
  }
}

export function getAssignments(): LivraisonAssignment[] {
  seedIfNeeded();
  if (typeof window === "undefined") return INITIAL_ASSIGNMENTS;
  const raw = localStorage.getItem(ASSIGNMENTS_KEY);
  if (!raw) return INITIAL_ASSIGNMENTS;
  try {
    return JSON.parse(raw) as LivraisonAssignment[];
  } catch {
    return INITIAL_ASSIGNMENTS;
  }
}

export function getDeliveryHistory(): DeliveryRecord[] {
  seedIfNeeded();
  if (typeof window === "undefined") return INITIAL_DELIVERY_HISTORY;
  const raw = localStorage.getItem(HISTORY_KEY);
  if (!raw) return INITIAL_DELIVERY_HISTORY;
  try {
    return (JSON.parse(raw) as DeliveryRecord[]).sort(
      (a, b) =>
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );
  } catch {
    return INITIAL_DELIVERY_HISTORY;
  }
}

export function getAssignmentsForLivreur(email: string): LivraisonAssignment[] {
  return getAssignments().filter(
    (a) => a.livreurEmail.toLowerCase() === email.toLowerCase()
  );
}

export function getTerrainOrdersForLivreur(
  email: string,
  allOrders: Order[]
): (Order & { assignment: LivraisonAssignment })[] {
  const assignments = getAssignmentsForLivreur(email);
  const completedIds = new Set(getDeliveryHistory().map((d) => d.orderId));

  return assignments
    .filter((a) => !completedIds.has(a.orderId))
    .map((assignment) => {
      const order = allOrders.find((o) => o.id === assignment.orderId);
      if (!order) return null;
      const status = getEffectiveStatus(order);
      if (status !== "pret") return null;
      return { ...order, assignment };
    })
    .filter((x): x is Order & { assignment: LivraisonAssignment } => x !== null);
}

export function recordDelivery(record: Omit<DeliveryRecord, "id">): DeliveryRecord {
  const history = getDeliveryHistory();
  const entry: DeliveryRecord = {
    ...record,
    id: `del-${Date.now()}`,
  };
  history.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));

  const assignments = getAssignments().filter((a) => a.orderId !== record.orderId);
  localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(assignments));

  return entry;
}

export function assignOrderToLivreur(
  assignment: Omit<LivraisonAssignment, "assignedAt">
): void {
  const list = getAssignments().filter((a) => a.orderId !== assignment.orderId);
  list.push({ ...assignment, assignedAt: new Date().toISOString() });
  localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(list));
}

export function removeAssignment(orderId: string): void {
  const list = getAssignments().filter((a) => a.orderId !== orderId);
  localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(list));
}

export function getAssignmentForOrder(
  orderId: string
): LivraisonAssignment | undefined {
  return getAssignments().find((a) => a.orderId === orderId);
}

/** Commandes prêtes, soldées, non livrées et sans assignation terrain */
export function getOrdersEligibleForTerrainAssignment(
  allOrders: Order[]
): Order[] {
  const assignedIds = new Set(getAssignments().map((a) => a.orderId));
  const completedIds = new Set(getDeliveryHistory().map((d) => d.orderId));

  return allOrders.filter((order) => {
    if (assignedIds.has(order.id) || completedIds.has(order.id)) return false;
    if (getEffectiveStatus(order) !== "pret") return false;
    return getOrderBalance(order) === 0;
  });
}

export function getActiveAssignmentsWithOrders(
  allOrders: Order[]
): { order: Order; assignment: LivraisonAssignment }[] {
  const completedIds = new Set(getDeliveryHistory().map((d) => d.orderId));

  return getAssignments()
    .filter((a) => !completedIds.has(a.orderId))
    .map((assignment) => {
      const order = allOrders.find((o) => o.id === assignment.orderId);
      if (!order || getEffectiveStatus(order) !== "pret") return null;
      return { order, assignment };
    })
    .filter(
      (x): x is { order: Order; assignment: LivraisonAssignment } => x !== null
    );
}

export function suggestDeliveryAddress(order: Order): string {
  const byClient: Record<string, string> = {
    "Clinique Santé+": "Clinique Santé+, Cocody",
    "École Les Étoiles": "École Les Étoiles, Yopougon",
    "Société Alpha": "Société Alpha, Plateau",
    "Boutique Mode Plus": "Boutique Mode Plus, Treichville",
    "Restaurant Le Palmier": "Restaurant Le Palmier, Marcory",
  };
  return byClient[order.client.name] ?? `${order.client.name} — adresse à préciser`;
}

export const DELIVERY_TYPE_LABELS: Record<DeliveryType, string> = {
  comptoir: "Comptoir",
  terrain: "Livraison terrain",
};

export const PROOF_TYPE_LABELS: Record<ProofType, string> = {
  signature_tablette: "Signature sur tablette",
  signature_import: "Signature importée",
};

export function getOrderBalance(order: Order): number {
  const paid = getEffectivePaid(order);
  return Math.max(0, order.total - paid);
}
