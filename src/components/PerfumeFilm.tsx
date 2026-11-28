"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bySlug } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll film for No. 01 Zenith. The scene starts in near-black and warms toward amber as you scroll:
 * the bottle turns and settles, a glint runs across the glass, notes rise one by one and the progress line fills.
 */
export default function PerfumeFilm() {
  const root = useRef<HTMLElement>(null);
  const p = bySlug("noon-01-zenith")!;
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.fromTo(".film__frame", { scale: 1.22 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .fromTo(".film__frame", { filter: "brightness(.3) saturate(.7)" }, { filter: "brightness(1) saturate(1.1)", ease: "none", duration: 0.8 }, 0)
        .fromTo(".film__bottle", { rotation: -5, y: -30 }, { rotation: 0, y: 0, ease: "power1.out", duration: 0.8 }, 0)
        .fromTo(".film__glint", { backgroundPosition: "120% 0" }, { backgroundPosition: "-20% 0", ease: "none", duration: 0.7 }, 0.15)
        .fromTo(".film__glint", { rotation: -5, y: -30 }, { rotation: 0, y: 0, ease: "power1.out", duration: 0.8 }, 0)
        .fromTo(".film__warm", { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.9 }, 0.1)
        .fromTo(".film__copy .eyebrow, .film__copy h2", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.18 }, 0.05)
        .fromTo(".note", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.17, duration: 0.15 }, 0.3)
        .fromTo(".film__cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.12 }, 0.82)
        .fromTo(".film__progress .bar i", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="film" ref={root} aria-label="No. 01 Zenith">
      <div className="film__pin">
        <div className="film__frame" aria-hidden="true">
          <img className="film__plate" src="/media/perfumes/plate.webp" alt="" />
          <img className="film__bottle" src="/media/perfumes/bottle.webp" alt="" />
          <div className="film__glint" style={{ ["--bottle" as string]: "url(/media/perfumes/bottle-mask.png)" }} />
        </div>
        <div className="film__warm" />
        <div className="film__shade" />
        <div className="film__edge t" /><div className="film__edge b" />
        <div className="film__copy">
          <span className="eyebrow" style={{ color: "rgba(239,234,226,.7)" }}>Perfume · No. 01</span>
          <h2 className="display">Zenith, <em>the hour without shadows.</em></h2>
          <div className="film__notes">
            <div className="note"><span className="eyebrow">Top</span><b>{p.notes!.top}</b></div>
            <div className="note"><span className="eyebrow">Heart</span><b>{p.notes!.heart}</b></div>
            <div className="note"><span className="eyebrow">Base</span><b>{p.notes!.base}</b></div>
          </div>
          <div className="film__cta">
            <Link href={`/product/${p.slug}`} className="btn">Discover Zenith</Link>
            <Link href="/shop/perfumes" className="link" style={{ alignSelf: "center", color: "var(--ivory)" }}>All four scents</Link>
          </div>
        </div>
        <div className="film__progress" aria-hidden="true">Scroll<span className="bar"><i /></span></div>
      </div>
    </section>
  );
}
