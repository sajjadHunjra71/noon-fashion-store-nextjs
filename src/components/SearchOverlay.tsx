"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { categoryMeta, formatPKR, products, type Product } from "@/lib/products";
import { useUI } from "@/lib/ui";
import { useDialog } from "@/hooks/useDialog";

const haystack = (p: Product) =>
  [p.name, p.category, categoryMeta[p.category].label, p.colour, p.tag, p.description, p.notes?.top, p.notes?.heart, p.notes?.base].filter(Boolean).join(" ").toLowerCase();
const INDEX = products.map((p) => ({ p, text: haystack(p) }));
const SUGGEST = ["Linen", "Black", "Oud", "Loafer", "Jasmine", "Trench"];

/** Client-side search across every product's name, category, colour and perfume notes. */
export default function SearchOverlay() {
  const open = useUI((s) => s.search);
  const setSearch = useUI((s) => s.setSearch);
  const [q, setQ] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const close = () => setSearch(false);
  useDialog(panel, open, close, input);

  // "/" opens search unless you are already typing somewhere.
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      setSearch(true);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [setSearch]);
  useEffect(() => { document.documentElement.classList.toggle("lock", open); }, [open]);

  const results = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return INDEX.filter((x) => words.every((w) => x.text.includes(w))).map((x) => x.p).slice(0, 8);
  }, [q]);

  return (
    <>
      <div className={`scrim ${open ? "on" : ""}`} onClick={close} aria-hidden="true" />
      <div ref={panel} className={`search ${open ? "on" : ""}`} role="dialog" aria-modal={open} aria-label="Search" inert={!open}>
        <div className="wrap">
          <div className="search__bar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 20 20" /></svg>
            <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search linen, loafers, oud…" aria-label="Search products" aria-controls="search-results" autoComplete="off" />
            <button className="link" onClick={close}>Close</button>
          </div>
          <div id="search-results" className="search__body" aria-live="polite">
            {!q.trim() ? (
              <div className="search__suggest">
                <span className="eyebrow">Try</span>
                <div className="chips">{SUGGEST.map((s) => <button key={s} className="chip" onClick={() => { setQ(s); input.current?.focus(); }}>{s}</button>)}</div>
              </div>
            ) : results.length ? (
              <>
                <span className="eyebrow">{results.length} {results.length === 1 ? "result" : "results"}</span>
                <ul className="search__grid">
                  {results.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/product/${p.slug}`} onClick={close}>
                        <span className="search__shot"><Image src={p.images[0]} alt="" fill sizes="(max-width: 860px) 45vw, 200px" /></span>
                        <b>{p.name}</b>
                        <small>{p.colour} · <span className="price">{formatPKR(p.price)}</span></small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="search__none">
                <p className="display">Nothing for “{q.trim()}”.</p>
                <p>Try a colour, a material or a perfume note, or <Link href="/shop" className="link" onClick={close}>browse everything</Link>.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
