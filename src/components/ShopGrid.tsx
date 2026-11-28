"use client";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { products, categoryMeta, type Category } from "@/lib/products";
import ProductCard from "./ProductCard";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(Flip);
type F = "all" | Category;
const STEP = 8;

export default function ShopGrid({ initial }: { initial: F }) {
  const [f, setF] = useState<F>(initial);
  const [sort, setSort] = useState("featured");
  const [shown, setShown] = useState(STEP);
  const grid = useRef<HTMLDivElement>(null);
  const state = useRef<Flip.FlipState | null>(null);

  const list = useMemo(() => {
    const l = products.filter((p) => f === "all" || p.category === f);
    if (sort === "low") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [f, sort]);

  const capture = () => { if (grid.current) state.current = Flip.getState(grid.current.querySelectorAll("[data-flip]")); };
  useLayoutEffect(() => {
    if (!state.current || matchMedia("(prefers-reduced-motion: reduce)").matches) { state.current = null; return; }
    Flip.from(state.current, {
      duration: 0.6, ease: "power3.inOut", absolute: true, scale: false, nested: true, onComplete: () => ScrollTrigger.refresh(),
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.03 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25 }),
    });
    state.current = null;
  }, [f, sort, shown]);

  const choose = (x: F) => {
    if (x === f) return;
    capture(); setF(x); setShown(STEP);
    history.replaceState(null, "", x === "all" ? "/shop" : `/shop/${x}`);
  };
  const title = f === "all" ? "Everything" : categoryMeta[f].label;
  const visible = list.slice(0, shown);
  return (
    <div className="wrap" style={{ paddingTop: 48, paddingBottom: 120 }}>
      <div className="sec__head" style={{ marginBottom: 32 }}>
        <div>
          <span className="eyebrow">{list.length} pieces</span>
          <h1 className="display" style={{ fontSize: "clamp(56px,8vw,128px)", marginTop: 8 }}>{title}</h1>
        </div>
        {f !== "all" && <p style={{ maxWidth: 360, color: "var(--mute)", lineHeight: 1.6 }}>{categoryMeta[f].blurb}</p>}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 32, paddingBottom: 20, borderBottom: "1px solid var(--line)" }}>
        <div className="chips" role="group" aria-label="Filter">
          {(["all", "clothes", "shoes", "perfumes"] as F[]).map((x) => (
            <button key={x} className="chip" aria-pressed={f === x} onClick={() => choose(x)}>{x === "all" ? "All" : categoryMeta[x].label}</button>
          ))}
        </div>
        <label style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13, color: "var(--mute)" }}>
          Sort
          <select className="select" value={sort} onChange={(e) => { capture(); setSort(e.target.value); }}>
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      <div className="grid" ref={grid}>
        {visible.map((p, i) => <ProductCard key={p.slug} p={p} eager={i < 4} />)}
      </div>
      <div className="more">
        <span>Showing {visible.length} of {list.length}</span>
        <div className="more__bar"><i style={{ width: `${(visible.length / list.length) * 100}%` }} /></div>
        {visible.length < list.length && <button className="btn ghost" onClick={() => { capture(); setShown(shown + STEP); }}>Load more</button>}
      </div>
    </div>
  );
}
