"use client";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useUI } from "@/lib/ui";
import { flyToBag } from "@/lib/fly";

/** Size, colour, quantity and add-to-bag logic shared by the product page and Quick view. */
export function useBuy(p: Product) {
  const [size, setSizeState] = useState<string | undefined>(p.sizes?.length === 1 ? p.sizes[0] : undefined);
  const [colour, setColour] = useState(p.colour);
  const [qty, setQty] = useState(1);
  const [warn, setWarn] = useState(false);
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);
  const notify = useUI((s) => s.notify);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const setSize = (s: string) => { setSizeState(s); setWarn(false); };
  const variant = p.model ? `${size} · ${colour}` : size;

  /** Returns false (and shows the size hint) when a size is still needed. */
  const buy = (from?: Element | null) => {
    if (p.sizes && !size) { setWarn(true); return false; }
    add(p.slug, variant, qty);
    flyToBag(from, p.images[0]);
    notify({ name: p.name, detail: [variant, qty > 1 ? `× ${qty}` : ""].filter(Boolean).join("  "), img: p.images[0] });
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1800);
    return true;
  };
  return { size, setSize, colour, setColour, qty, setQty, warn, added, buy };
}
