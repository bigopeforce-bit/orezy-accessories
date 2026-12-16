import type { Order } from "./types";

const KEY = "orezy_orders";

/** Orders placed from the static boutique live in the visitor's browser. */
export function listLocalOrders(): Order[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalOrder(order: Order) {
  try {
    const next = [order, ...listLocalOrders().filter((o) => o.code !== order.code)].slice(0, 50);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — the WhatsApp message still contains everything */
  }
}

export function getLocalOrder(code: string): Order | undefined {
  return listLocalOrders().find((o) => o.code.toLowerCase() === code.trim().toLowerCase());
}
