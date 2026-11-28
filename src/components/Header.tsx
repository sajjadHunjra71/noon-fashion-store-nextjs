"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NoonLogo } from "./Logo";
import { useCart, cartCount } from "@/lib/cart";

const nav = [
  { href: "/shop/clothes", label: "Clothes" },
  { href: "/shop/shoes", label: "Shoes" },
  { href: "/shop/perfumes", label: "Perfumes" },
  { href: "/shop", label: "All" },
];

export default function Header() {
  const path = usePathname();
  const lines = useCart((s) => s.lines);
  const bump = useCart((s) => s.bump);
  const setOpen = useCart((s) => s.setOpen);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mounted, setMounted] = useState(false);
  const nRef = useRef<HTMLSpanElement>(null);

  useEffect(() => setMounted(true), []);
  // Hide on scroll down, show again on scroll up (always shown near the top or with the menu open).
  const [hidden, setHidden] = useState(false);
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
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const el = nRef.current;
    if (!el || !bump) return;
    setHidden(false);
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  }, [bump]);

  const n = mounted ? cartCount(lines) : 0;
  return (
    <>
      <header className={`hdr ${scrolled ? "scrolled" : ""} ${hidden && !menu ? "hide" : ""}`} onFocusCapture={() => setHidden(false)}>
        <div className="wrap hdr__in">
          <nav className="hdr__nav" aria-label="Main">
            {nav.map((x) => (
              <Link key={x.href} href={x.href} className={path === x.href ? "on" : ""}>{x.label}</Link>
            ))}
          </nav>
          <button className="menu-btn" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
          <Link href="/" className="hdr__logo" aria-label="Noon home"><NoonLogo /></Link>
          <div className="hdr__right">
            <Link href="/shop" className="hide-sm">Search</Link>
            <button className="bag" onClick={() => setOpen(true)} aria-label={`Bag, ${n} items`}>
              <span className="hide-sm">Bag</span>
              <span ref={nRef} className="bag__n">{n}</span>
            </button>
          </div>
        </div>
      </header>
      <nav className={`mnav ${menu ? "on" : ""}`} aria-hidden={!menu}>
        <Link href="/">Home</Link>
        {nav.map((x) => <Link key={x.href} href={x.href}>{x.label === "All" ? "Shop all" : x.label}</Link>)}
        <Link href="/checkout">Checkout</Link>
      </nav>
    </>
  );
}
