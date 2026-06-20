import type { Order, OrderStatus } from "@/lib/mock-data";
import { orders } from "@/lib/mock-data";

const STATUS_KEY = "imprimerie_order_status";
const PAYMENT_KEY = "imprimerie_order_payments";

export function getStatusOverrides(): Record<string, OrderStatus> {
  if (typeof window === "undefined") return {};
  const raw = sessionStorage.getItem(STATUS_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, OrderStatus>;
  } catch {
    return {};
  }
}

export function setOrderStatus(orderId: string, status: OrderStatus): void {
  const map = getStatusOverrides();
  map[orderId] = status;
  sessionStorage.setItem(STATUS_KEY, JSON.stringify(map));
}

export function getEffectiveStatus(order: Order): OrderStatus {
  return getStatusOverrides()[order.id] ?? order.status;
}

export function getPaymentOverrides(): Record<string, number> {
  if (typeof window === "undefined") return {};
  const raw = sessionStorage.getItem(PAYMENT_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, number>;
  } catch {
    return {};
  }
}

export function setOrderPaid(orderId: string, paid: number): void {
  const map = getPaymentOverrides();
  map[orderId] = paid;
  sessionStorage.setItem(PAYMENT_KEY, JSON.stringify(map));
}

export function getEffectivePaid(order: Order): number {
  return getPaymentOverrides()[order.id] ?? order.paid;
}

export function mergeOrder(order: Order): Order {
  return {
    ...order,
    status: getEffectiveStatus(order),
    paid: getEffectivePaid(order),
  };
}

export function getMergedOrders(): Order[] {
  return orders.map(mergeOrder);
}

export function getOrderById(id: string): Order | undefined {
  return getMergedOrders().find((o) => o.id === id);
}
