"use client";
import { create } from "zustand";

export type Toast = { id: number; name: string; detail: string; img: string };
type UIState = {
  quick: string | null; // slug shown in Quick view
  search: boolean;
  toast: Toast | null;
  openQuick: (slug: string | null) => void;
  setSearch: (v: boolean) => void;
  notify: (t: Omit<Toast, "id">) => void;
  dismiss: () => void;
};

/** UI-only state (never persisted): overlays and the added-to-bag toast. */
export const useUI = create<UIState>()((set) => ({
  quick: null,
  search: false,
  toast: null,
  openQuick: (quick) => set({ quick }),
  setSearch: (search) => set({ search }),
  notify: (t) => set({ toast: { ...t, id: Date.now() } }),
  dismiss: () => set({ toast: null }),
}));
