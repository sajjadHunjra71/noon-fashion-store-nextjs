"use client";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { byCategory, categoryMeta, formatPKR, type Category } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);
const ShoeViewer = dynamic(() => import("./ShoeViewer"), { ssr: false, loading: () => <div className="viewer viewer--compact viewer--loading" /> });
const cats: Category[] = ["clothes", "shoes", "perfumes"];
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CategoryFlood() {
  const [cat, setCat] = useState<Category>("clothes");
  const [prev, setPrev] = useState<Category>("clothes");
  const root = useRef<HTMLElement>(null);
  const wash = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const origin = useRef({ x: 50, y: 10 });
  const meta = categoryMeta[cat];
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll: the giant word slides one way while the product drifts the other. Heading rises from a mask once.
  useEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".flood__wordwrap", { xPercent: 12 }, { xPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".flood__drift", { x: -40, y: 50 }, { x: 40, y: -50, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".flood__copy h2", { clipPath: "inset(0% -5% 100% -5%)", y: "0.35em" }, { clipPath: "inset(-25% -5% -25% -5%)", y: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: ".flood__copy", start: "top 85%", once: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  // Tab change: colour floods from the tap point, old word fades out while the new word rises.
  useEffect(() => {
    if (cat === prev) return;
    if (calm()) { setPrev(cat); return; }
    const tl = gsap.timeline({ onComplete: () => setPrev(cat) });
    const { x, y } = origin.current;
    tl.fromTo(wash.current, { clipPath: `circle(0% at ${x}% ${y}%)` }, { clipPath: `circle(150% at ${x}% ${y}%)`, duration: 0.9, ease: "power3.inOut" })
      .fromTo(word.current!.children, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.05 }, 0.15)
      .fromTo(hero.current, { y: 60, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" }, 0.3)
      .fromTo(".flood__copy > *, .mini", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.05 }, 0.35);
    return () => { tl.kill(); };
  }, [cat, prev]);

  const pick = (c: Category, e: React.MouseEvent) => {
    if (c === cat) return;
    const r = root.current!.getBoundingClientRect();
    origin.current = { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
    setPrev(cat); setCat(c);
  };
  const minis = byCategory(cat).filter((p) => !p.model).slice(0, 3);
  const leaving = prev !== cat ? categoryMeta[prev].word : null;
  return (
    <section ref={root} className={`flood flood--${cat}`} style={{ color: meta.ink }} aria-label="Shop by category">
      <div className="flood__bg" style={{ background: categoryMeta[prev].tone }} />
      <div className="flood__wash" ref={wash} style={{ background: meta.tone }} />
      <div className="flood__tabs" role="tablist" aria-label="Category">
        {cats.map((c) => (
          <button key={c} role="tab" className="tab" aria-selected={c === cat} onClick={(e) => pick(c, e)}>{categoryMeta[c].label}</button>
        ))}
      </div>
      <div className="flood__wordwrap" aria-hidden="true">
        {leaving && <div className="flood__word out" key={"out" + leaving}>{leaving.split("").map((l, i) => <span key={i}>{l}</span>)}</div>}
        <div className="flood__word" ref={word} key={cat}>{meta.word.split("").map((l, i) => <span key={i}>{l}</span>)}</div>
      </div>
      <div className={`wrap flood__body flood__body--${cat}`} role="tabpanel" aria-label={meta.label}>
        <div className="flood__copy">
          <span className="eyebrow">{byCategory(cat).length} pieces</span>
          <h2 className="display">{meta.label}</h2>
          <p>{meta.blurb}</p>
          <Link href={`/shop/${cat}`} className="btn">Shop {meta.label.toLowerCase()}</Link>
        </div>
        {cat === "clothes" && (
          <div className="flood__drift"><div className="flood__hero flood__layers" ref={hero}>
            <Image className="flood__look" src="/media/looks/l2.webp" alt="" width={272} height={803} sizes="(max-width: 860px) 40vw, 260px" />
            <Image className="flood__cut" src={meta.hero} alt="Long Trench in sand" width={493} height={911} sizes="(max-width: 860px) 60vw, 420px" />
            <span className="flood__cap">The Long Trench, look 02</span>
          </div></div>
        )}
        {cat === "shoes" && (
          <div className="flood__drift"><div className="flood__hero flood__stage" ref={hero}>
            {near ? <ShoeViewer compact /> : <div className="viewer viewer--compact viewer--loading" />}
            <Link href="/product/studio-runner" className="flood__stagecta">Studio Runner in 3D <span aria-hidden="true">→</span></Link>
          </div></div>
        )}
        {cat === "perfumes" && (
          <div className="flood__drift"><div className="flood__hero" ref={hero}>
            <Image src={meta.hero} alt="No. 02 Oud Dusk" width={403} height={683} sizes="(max-width: 860px) 70vw, 460px" />
          </div></div>
        )}
        {cat === "perfumes" ? (
          <ol className="flood__index">
            {byCategory("perfumes").map((p, i) => (
              <li key={p.slug} className="mini">
                <Link href={`/product/${p.slug}`}>
                  <span className="flood__no">{String(i + 1).padStart(2, "0")}</span>
                  <span><b>{p.name.replace(/^No\. \d+ /, "")}</b><small>{p.notes?.heart}</small></span>
                  <span className="price">{formatPKR(p.price)}</span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <div className="flood__mini">
            {minis.map((p) => (
              <Link href={`/product/${p.slug}`} className="mini" key={p.slug}>
                <span className="mini__img"><Image src={p.images[0]} alt="" fill sizes="64px" /></span>
                <div><b>{p.name}</b><span className="price">{formatPKR(p.price)}</span></div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
