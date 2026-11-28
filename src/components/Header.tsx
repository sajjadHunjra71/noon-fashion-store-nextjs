"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NoonLogo } from "./Logo";
import { useCart, cartCount } from "@/lib/cart";
import { useUI } from "@/lib/ui";
import { byCategory, categoryMeta, formatPKR, type Category } from "@/lib/products";

const CATS: Category[] = ["clothes", "shoes", "perfumes"];

function Mega({ cat, onClose }: { cat: Category; onClose: () => void }) {
  const m = categoryMeta[cat];
  const picks = byCategory(cat).slice(0, 3);
  return (
    <div className="mega__in wrap">
      <Link href={`/shop/${cat}`} className="mega__feature" onClick={onClose} style={{ background: m.tone }}>
        <Image src={m.hero} alt="" fill sizes="260px" />
        <span className="mega__word display" aria-hidden="true">{m.word}</span>
      </Link>
      <div className="mega__copy">
        <span className="eyebrow">{byCategory(cat).length} pieces</span>
        <p className="display">{m.label}</p>
        <p className="mega__blurb">{m.blurb}</p>
        <Link href={`/shop/${cat}`} className="link" onClick={onClose}>Shop all {m.label.toLowerCase()}</Link>
      </div>
      <ul className="mega__list">
        {picks.map((p) => (
          <li key={p.slug}>
            <Link href={`/product/${p.slug}`} onClick={onClose}>
              <span className="mega__thumb"><Image src={p.images[0]} alt="" fill sizes="72px" /></span>
              <span><b>{p.name}</b><small className="price">{formatPKR(p.price)}</small></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const path = usePathname();
  const lines = useCart((s) => s.lines);
  const bump = useCart((s) => s.bump);
  const setOpen = useCart((s) => s.setOpen);
  const setSearch = useUI((s) => s.setSearch);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState<Category | null>(null);
  const [mounted, setMounted] = useState(false);
  const nRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const home = path === "/";

  useEffect(() => setMounted(true), []);
  // Hide on scroll down, show again on scroll up (always shown near the top or with a menu open).
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 160); last = y; }
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMenu(false); setMega(null); }, [path]);
  useEffect(() => { document.documentElement.classList.toggle("lock", menu); }, [menu]);
  useEffect(() => {
    if (!mega && !menu) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(null); setMenu(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [mega, menu]);
  useEffect(() => {
    const el = nRef.current;
    if (!el || !bump) return;
    setHidden(false);
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  }, [bump]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const openMega = (c: Category | null) => { window.clearTimeout(timer.current); setMega(c); };
  const closeSoon = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setMega(null), 160); };
  const n = mounted ? cartCount(lines) : 0;
  const clear = home && !scrolled && !mega && !menu;
  return (
    <>
      <header
        className={`hdr ${scrolled ? "scrolled" : ""} ${clear ? "clear" : ""} ${hidden && !menu && !mega ? "hide" : ""} ${mega ? "mega-on" : ""}`}
        onFocusCapture={() => setHidden(false)}
        onMouseLeave={closeSoon}
      >
        <div className="wrap hdr__in">
          <nav className="hdr__nav" aria-label="Main">
            {CATS.map((c) => {
              const href = `/shop/${c}`;
              return (
                <Link key={c} href={href} className={path === href ? "on" : ""} aria-expanded={mega === c} aria-controls="mega"
                  onMouseEnter={() => openMega(c)} onFocus={() => openMega(c)}>{categoryMeta[c].label}</Link>
              );
            })}
            <Link href="/shop" className={path === "/shop" ? "on" : ""} onMouseEnter={() => openMega(null)} onFocus={() => openMega(null)}>All</Link>
          </nav>
          <button className="menu-btn" aria-expanded={menu} aria-controls="mnav" onClick={() => setMenu(!menu)}>
            <span className="burger" aria-hidden="true"><i /><i /></span>{menu ? "Close" : "Menu"}
          </button>
          <Link href="/" className="hdr__logo" aria-label="Noon home" onMouseEnter={() => openMega(null)}><NoonLogo /></Link>
          <div className="hdr__right" onMouseEnter={() => openMega(null)}>
            <button className="icon-btn" onClick={() => setSearch(true)} aria-label="Search (press /)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 20 20" /></svg>
              <span className="hide-sm">Search</span>
            </button>
            <button className="bag" onClick={() => setOpen(true)} aria-label={`Bag, ${n} items`}>
              <span className="hide-sm">Bag</span>
              <span ref={nRef} className="bag__n">{n}</span>
            </button>
          </div>
        </div>
        <div id="mega" className={`mega ${mega ? "on" : ""}`} onMouseEnter={() => window.clearTimeout(timer.current)} inert={!mega}>
          {CATS.map((c) => (
            <div key={c} className={`mega__panel ${mega === c ? "on" : ""}`} aria-hidden={mega !== c}>
              <Mega cat={c} onClose={() => setMega(null)} />
            </div>
          ))}
        </div>
      </header>
      <div className={`mega-scrim ${mega ? "on" : ""}`} onMouseEnter={() => setMega(null)} aria-hidden="true" />
      <nav id="mnav" className={`mnav ${menu ? "on" : ""}`} aria-label="Menu" inert={!menu}>
        <div className="mnav__links">
          {[{ href: "/", label: "Home" }, ...CATS.map((c) => ({ href: `/shop/${c}`, label: categoryMeta[c].label })), { href: "/shop", label: "Shop all" }, { href: "/checkout", label: "Checkout" }].map((x, i) => (
            <Link key={x.href} href={x.href} style={{ "--i": i } as React.CSSProperties}>{x.label}</Link>
          ))}
        </div>
        <button className="mnav__search" style={{ "--i": 6 } as React.CSSProperties} onClick={() => { setMenu(false); setSearch(true); }}>Search the store</button>
      </nav>
    </>
  );
}
