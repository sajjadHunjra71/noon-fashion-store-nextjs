"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { bySlug, formatPKR, type Product } from "@/lib/products";
import { useUI } from "@/lib/ui";
import { useBuy } from "@/hooks/useBuy";
import { useDialog } from "@/hooks/useDialog";
import SizePicker from "./SizePicker";
import Qty from "./Qty";

function Sheet({ p, close }: { p: Product; close: () => void }) {
  const b = useBuy(p);
  const shot = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useDialog(panel, true, close);
  return (
    <div className="qv" ref={panel} role="dialog" aria-modal="true" aria-label={`Quick view: ${p.name}`}>
      <div className="qv__shot" ref={shot}><Image src={p.images[0]} alt={`${p.name} in ${p.colour}`} fill sizes="(max-width: 860px) 100vw, 420px" /></div>
      <div className="qv__buy">
        <button className="qv__close link" onClick={close}>Close</button>
        <span className="eyebrow">{p.tag ?? p.category}</span>
        <h2 className="display">{p.name}</h2>
        <div className="price">{formatPKR(p.price)}</div>
        <p className="qv__desc">{p.description}</p>
        <SizePicker p={p} size={b.size} onPick={b.setSize} warn={b.warn} />
        <div className="buy__row">
          <Qty value={b.qty} onChange={b.setQty} label="Quantity" />
          <button className="btn wide" onClick={() => { if (b.buy(shot.current)) setTimeout(close, 450); }}>{b.added ? "Added" : "Add to bag"}</button>
        </div>
        <Link className="link qv__more" href={`/product/${p.slug}`} onClick={close}>{p.model ? "Turn it in 3D" : "Full details"}</Link>
      </div>
    </div>
  );
}

export default function QuickView() {
  const slug = useUI((s) => s.quick);
  const openQuick = useUI((s) => s.openQuick);
  const p = slug ? bySlug(slug) : undefined;
  const close = () => openQuick(null);
  useEffect(() => {
    document.documentElement.classList.toggle("lock", !!p);
    return () => document.documentElement.classList.remove("lock");
  }, [p]);
  return (
    <>
      <div className={`scrim ${p ? "on" : ""}`} onClick={close} aria-hidden="true" />
      {p && <Sheet key={p.slug} p={p} close={close} />}
    </>
  );
}
