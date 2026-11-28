"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { bySlug, formatPKR } from "@/lib/products";

export const FREE_SHIP = 15000;

export function useTotals() {
  const lines = useCart((s) => s.lines);
  const rows = lines.map((l) => ({ ...l, p: bySlug(l.slug)! })).filter((r) => r.p);
  const subtotal = rows.reduce((a, r) => a + r.p.price * r.qty, 0);
  return { rows, subtotal };
}

export default function CartDrawer() {
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const setQty = useCart((s) => s.setQty);
  const { rows, subtotal } = useTotals();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [setOpen]);
  const left = Math.max(0, FREE_SHIP - subtotal);
  if (!mounted) return null;
  return (
    <>
      <div className={`scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "on" : ""}`} aria-hidden={!open} aria-label="Your bag" inert={!open}>
        <div className="drawer__head">
          <span className="eyebrow" style={{ color: "var(--ink)" }}>Your bag ({rows.reduce((a, r) => a + r.qty, 0)})</span>
          <button className="link" onClick={() => setOpen(false)}>Close</button>
        </div>
        <div className="drawer__body">
          {rows.length === 0 ? (
            <div className="empty">
              <p className="display" style={{ fontSize: 34, color: "var(--ink)" }}>Your bag is empty.</p>
              <p style={{ margin: "12px 0 24px" }}>Start with the new linen.</p>
              <Link href="/shop/clothes" className="btn" onClick={() => setOpen(false)}>Shop clothes</Link>
            </div>
          ) : rows.map((r) => (
            <div className="line" key={r.slug + r.size}>
              <Link href={`/product/${r.slug}`} className="line__img" onClick={() => setOpen(false)}><img src={r.p.images[0]} alt="" /></Link>
              <div>
                <h4>{r.p.name}</h4>
                <small>{r.p.colour}{r.size ? ` · ${r.size}` : ""}</small>
                <div className="qty">
                  <button aria-label="One less" onClick={() => setQty(r.slug, r.size, r.qty - 1)}>−</button>
                  <span>{r.qty}</span>
                  <button aria-label="One more" onClick={() => setQty(r.slug, r.size, r.qty + 1)}>+</button>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span className="price" style={{ fontSize: 14 }}>{formatPKR(r.p.price * r.qty)}</span>
                <button className="link" style={{ display: "block", marginTop: 40, fontSize: 10, marginLeft: "auto" }} onClick={() => setQty(r.slug, r.size, 0)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        {rows.length > 0 && (
          <div className="drawer__foot">
            <div className="free">
              {left > 0 ? <>You are {formatPKR(left)} away from free delivery.</> : <>Your delivery is free.</>}
              <div className="free__bar"><i style={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }} /></div>
            </div>
            <div className="sumrow total"><span>Subtotal</span><span className="price">{formatPKR(subtotal)}</span></div>
            <p style={{ fontSize: 12, color: "var(--mute)", margin: "4px 0 16px" }}>Delivery and taxes are shown at checkout.</p>
            <Link href="/checkout" className="btn wide" onClick={() => setOpen(false)}>Checkout</Link>
          </div>
        )}
      </aside>
    </>
  );
}
