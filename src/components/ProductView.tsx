"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { formatPKR, type Product } from "@/lib/products";
import { useBuy } from "@/hooks/useBuy";
import Gallery from "./Gallery";
import SizePicker from "./SizePicker";
import Qty from "./Qty";

const ShoeViewer = dynamic(() => import("./ShoeViewer"), { ssr: false, loading: () => <div className="viewer viewer--loading" /> });

const CARE = {
  perfumes: { title: "How to wear", body: "Spray on pulse points from 15 cm. Store away from direct sunlight." },
  other: { title: "Care", body: "Cool hand wash or dry clean. Dry flat in the shade. Steam, do not iron hot." },
};

export default function ProductView({ p }: { p: Product }) {
  const b = useBuy(p);
  const track = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const isPerfume = p.category === "perfumes";
  const care = isPerfume ? CARE.perfumes : CARE.other;
  const onAdd = () => b.buy(p.model ? btn.current : track.current?.querySelector(".gallery__slide.on") ?? track.current);
  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href={`/shop/${p.category}`} className="cap">{p.category}</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{p.name}</span>
      </nav>
      <div className={`pdp ${p.model ? "pdp--3d" : ""} ${p.images.length < 2 || new Set(p.images).size < 2 ? "pdp--single" : ""}`}>
        {p.model ? <ShoeViewer onVariant={b.setColour} poster={p.images[0]} /> : <Gallery p={p} trackRef={track} />}
        <div className="buy">
          <span className="eyebrow">{p.tag ?? p.category}</span>
          <h1 className="display">{p.name}</h1>
          <div className="buy__price price">{formatPKR(p.price)}</div>
          <p className="buy__desc">{p.description}</p>
          <div className="row-label"><b>{isPerfume ? "Type" : "Colour"}</b><span>{p.model ? b.colour : p.colour}</span></div>
          <SizePicker p={p} size={b.size} onPick={b.setSize} warn={b.warn} />
          <div className="buy__row">
            <Qty value={b.qty} onChange={b.setQty} label="Quantity" />
            <button ref={btn} className={`btn wide ${b.added ? "is-added" : ""}`} onClick={onAdd}>
              <span className="btn__label">{b.added ? "Added to bag" : <>Add to bag<span className="btn__price"> · {formatPKR(p.price * b.qty)}</span></>}</span>
            </button>
          </div>
          {p.notes && (
            <div className="notes3">
              <div><span>Top</span>{p.notes.top}</div>
              <div><span>Heart</span>{p.notes.heart}</div>
              <div><span>Base</span>{p.notes.base}</div>
            </div>
          )}
          <ul className="assure">
            <li>Delivery in 2 to 4 working days</li>
            <li>Free returns within 14 days</li>
            <li>Cash on delivery available</li>
          </ul>
          <div className="acc">
            <details><summary>Delivery and returns</summary><p>Delivery across Pakistan in 2 to 4 working days, free over Rs 15,000. Returns are free within 14 days.</p></details>
            <details><summary>{care.title}</summary><p>{care.body}</p></details>
            <details><summary>Payment</summary><p>Card, Apple Pay, Google Pay, PayPal, JazzCash, Easypaisa or cash on delivery. This is a demo store: no payment is taken.</p></details>
          </div>
        </div>
      </div>
    </div>
  );
}
