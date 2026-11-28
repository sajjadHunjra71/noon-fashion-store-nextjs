"use client";
import { useCart } from "./cart";
import { bySlug } from "./products";

export const FREE_SHIP = 15000;

/** Cart lines joined with their products, plus the subtotal. */
export function useTotals() {
  const lines = useCart((s) => s.lines);
  const rows = lines.flatMap((l) => { const p = bySlug(l.slug); return p ? [{ ...l, p }] : []; });
  const subtotal = rows.reduce((a, r) => a + r.p.price * r.qty, 0);
  return { rows, subtotal };
}
