"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = { slug: string; size?: string; qty: number };
type CartState = {
  lines: CartLine[];
  open: boolean;
  bump: number;
  add: (slug: string, size?: string, qty?: number) => void;
  setQty: (slug: string, size: string | undefined, qty: number) => void;
  clear: () => void;
  setOpen: (v: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      bump: 0,
      add: (slug, size, qty = 1) =>
        set((s) => {
          const i = s.lines.findIndex((l) => l.slug === slug && l.size === size);
          const lines = [...s.lines];
          if (i >= 0) lines[i] = { ...lines[i], qty: lines[i].qty + qty };
          else lines.push({ slug, size, qty });
          return { lines, bump: s.bump + 1 };
        }),
      setQty: (slug, size, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => !(l.slug === slug && l.size === size)) : s.lines.map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l)),
        })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
    }),
    { name: "noon-cart", partialize: (s) => ({ lines: s.lines }) }
  )
);

export const cartCount = (lines: CartLine[]) => lines.reduce((a, l) => a + l.qty, 0);
