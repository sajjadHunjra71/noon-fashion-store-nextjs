"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { formatPKR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { flyToBag } from "@/lib/fly";

const ShoeViewer = dynamic(() => import("./ShoeViewer"), { ssr: false, loading: () => <div className="viewer" /> });

export default function ProductView({ p }: { p: Product }) {
  const imgs = [...new Set(p.images)];
  const [cur, setCur] = useState(0);
  const [size, setSize] = useState<string | undefined>(p.sizes?.length === 1 ? p.sizes[0] : undefined);
  const [warn, setWarn] = useState(false);
  const [colour, setColour] = useState(p.colour);
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const track = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  const go = (i: number) => {
    setCur(i);
    const t = track.current; if (!t) return;
    if (getComputedStyle(t).display === "flex") t.scrollTo({ left: i * t.clientWidth, behavior: "smooth" });
    else (t.children[i] as HTMLElement)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  const onAdd = () => {
    if (p.sizes && !size) { setWarn(true); return; }
    add(p.slug, p.model ? `${size} · ${colour}` : size);
    flyToBag(p.model ? btn.current : track.current?.children[cur], p.images[0]);
    setAdded(true); setTimeout(() => setAdded(false), 1800);
  };
  const isPerfume = p.category === "perfumes";
  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>/<Link href={`/shop/${p.category}`} style={{ textTransform: "capitalize" }}>{p.category}</Link>/<span style={{ color: "var(--ink)" }}>{p.name}</span></nav>
      <div className={`pdp ${p.model ? "pdp--3d" : ""}`}>
        {p.model ? (
          <ShoeViewer onVariant={setColour} />
        ) : (
          <>
            <div className="thumbs" aria-label="Images">
              {imgs.map((src, i) => (
                <button key={src} aria-current={cur === i} aria-label={`Image ${i + 1}`} onMouseEnter={() => go(i)} onFocus={() => go(i)} onClick={() => go(i)}><img src={src} alt="" /></button>
              ))}
            </div>
            <div className="gallery">
              <div className="gallery__track" ref={track} onScroll={(e) => { const t = e.currentTarget; if (getComputedStyle(t).display === "flex") setCur(Math.round(t.scrollLeft / t.clientWidth)); }}>
                {imgs.map((src, i) => (
                  <div className="gallery__slide" key={src} style={{ display: "block" }}>
                    <img src={src} alt={i === 0 ? `${p.name} in ${p.colour}` : p.category === "clothes" ? `${p.name} worn in the lookbook` : `${p.name}, close-up`} loading={i === 0 ? "eager" : "lazy"} />
                  </div>
                ))}
              </div>
              {imgs.length > 1 && <div className="gallery__dots" aria-hidden="true">{imgs.map((_, i) => <i key={i} className={cur === i ? "on" : ""} />)}</div>}
            </div>
          </>
        )}
        <div className="buy">
          <span className="eyebrow">{p.tag ?? p.category}</span>
          <h1 className="display">{p.name}</h1>
          <div className="buy__price price">{formatPKR(p.price)}</div>
          <p className="buy__desc">{p.description}</p>
          <div className="row-label"><b style={{ fontWeight: 500 }}>{isPerfume ? "Type" : "Colour"}</b><span>{p.model ? colour : p.colour}</span></div>
          {p.sizes && (
            <>
              <div className="row-label"><b style={{ fontWeight: 500 }}>{isPerfume ? "Bottle" : "Size"}</b>{!isPerfume && <span>Fits true to size</span>}</div>
              <div className="sizes" role="radiogroup" aria-label="Size">
                {p.sizes.map((s) => (
                  <button key={s} className="size" role="radio" aria-checked={size === s} onClick={() => { setSize(s); setWarn(false); }}>{s}</button>
                ))}
              </div>
              <div className="size-msg" aria-live="polite">{warn ? "Please choose a size first." : ""}</div>
            </>
          )}
          <button ref={btn} className="btn wide" onClick={onAdd} style={{ marginTop: 8 }}>{added ? "Added to bag" : "Add to bag"}</button>
          {added && <button className="link" style={{ display: "block", margin: "16px auto 0" }} onClick={() => setOpen(true)}>View bag</button>}
          {p.notes && (
            <div className="notes3" style={{ marginTop: 32 }}>
              <div><span>Top</span>{p.notes.top}</div>
              <div><span>Heart</span>{p.notes.heart}</div>
              <div><span>Base</span>{p.notes.base}</div>
            </div>
          )}
          <div className="acc">
            <details><summary>Delivery and returns</summary><p>Delivery across Pakistan in 2 to 4 working days, free over Rs 15,000. Returns are free within 14 days.</p></details>
            <details><summary>{isPerfume ? "How to wear" : "Care"}</summary><p>{isPerfume ? "Spray on pulse points from 15 cm. Store away from direct sunlight." : "Cool hand wash or dry clean. Dry flat in the shade. Steam, do not iron hot."}</p></details>
            <details><summary>Payment</summary><p>Card, Apple Pay, Google Pay, PayPal, JazzCash, Easypaisa or cash on delivery.</p></details>
          </div>
        </div>
      </div>
    </div>
  );
}
