"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPKR } from "@/lib/products";
import { useTotals, FREE_SHIP } from "@/lib/totals";
import { useDialog } from "@/hooks/useDialog";
import Qty from "./Qty";

export { useTotals, FREE_SHIP };

export default function CartDrawer() {
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const setQty = useCart((s) => s.setQty);
  const { rows, subtotal } = useTotals();
  const [mounted, setMounted] = useState(false);
  const [leaving, setLeaving] = useState<string[]>([]);
  const panel = useRef<HTMLElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
  }, [open]);
  useDialog(panel, open, () => setOpen(false), closeBtn);

  /** Fade and fold the line away first, then take it out of the bag. */
  const remove = (slug: string, size: string | undefined) => {
    const key = slug + (size ?? "");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setQty(slug, size, 0); return; }
    setLeaving((l) => [...l, key]);
    window.setTimeout(() => { setQty(slug, size, 0); setLeaving((l) => l.filter((k) => k !== key)); }, 380);
  };
  const left = Math.max(0, FREE_SHIP - subtotal);
  const count = rows.reduce((a, r) => a + r.qty, 0);
  if (!mounted) return null;
  return (
    <>
      <div className={`scrim ${open ? "on" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside ref={panel} className={`drawer ${open ? "on" : ""}`} aria-hidden={!open} aria-label="Your bag" role="dialog" aria-modal={open} inert={!open}>
        <div className="drawer__head">
          <span className="eyebrow ink">Your bag ({count})</span>
          <button ref={closeBtn} className="link" onClick={() => setOpen(false)}>Close</button>
        </div>
        <div className="drawer__body">
          {rows.length === 0 ? (
            <div className="empty">
              <p className="display empty__title">Your bag is empty.</p>
              <p>Start with the new linen, or find a scent for the evening.</p>
              <div className="empty__ctas">
                <Link href="/shop/clothes" className="btn" onClick={() => setOpen(false)}>Shop clothes</Link>
                <Link href="/shop/perfumes" className="btn ghost" onClick={() => setOpen(false)}>Perfumes</Link>
              </div>
            </div>
          ) : rows.map((r, i) => {
            const key = r.slug + (r.size ?? "");
            return (
              <div className={`line ${leaving.includes(key) ? "leaving" : ""}`} key={key} style={{ "--i": i } as React.CSSProperties}>
                <div className="line__in">
                  <Link href={`/product/${r.slug}`} className="line__img" onClick={() => setOpen(false)} aria-label={r.p.name}>
                    <Image src={r.p.images[0]} alt="" fill sizes="84px" />
                  </Link>
                  <div>
                    <h4>{r.p.name}</h4>
                    <small>{r.p.colour}{r.size ? ` · ${r.size}` : ""}</small>
                    <Qty value={r.qty} onChange={(n) => setQty(r.slug, r.size, n)} label={`Quantity of ${r.p.name}`} />
                  </div>
                  <div className="line__end">
                    <span className="price">{formatPKR(r.p.price * r.qty)}</span>
                    <button className="link line__rm" onClick={() => remove(r.slug, r.size)} aria-label={`Remove ${r.p.name}`}>Remove</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {rows.length > 0 && (
          <div className="drawer__foot">
            <div className="free">
              {left > 0 ? <>You are {formatPKR(left)} away from free delivery.</> : <>Your delivery is free.</>}
              <div className="free__bar"><i style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_SHIP)})` }} /></div>
            </div>
            <div className="sumrow total"><span>Subtotal</span><span className="price">{formatPKR(subtotal)}</span></div>
            <p className="fine">Delivery is shown at checkout. Demo store: no payment is taken.</p>
            <Link href="/checkout" className="btn wide" onClick={() => setOpen(false)}>Checkout</Link>
          </div>
        )}
      </aside>
    </>
  );
}
