"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NoonMark } from "./Logo";
import { byCategory, products } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);
const stats = [
  { n: products.length, label: "pieces this season" },
  { n: byCategory("perfumes").length, label: "fragrances, small batch" },
  { n: 14, label: "days to return" },
];

/** "The name": the ن is drawn stroke by stroke as you scroll in, and the numbers count up once. */
export default function Story() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const path = el.querySelector<SVGPathElement>(".story__mark path")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.querySelector(".story__mark")!.classList.add("static"); return; }
    const len = path.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
      gsap.timeline({ scrollTrigger: { trigger: ".story__mark", start: "top 80%", end: "center 45%", scrub: 0.8 } })
        .to(path, { strokeDashoffset: 0, ease: "none", duration: 1 })
        .to(path, { fillOpacity: 1, ease: "none", duration: 0.35 }, 0.75);
      el.querySelectorAll<HTMLElement>(".stats b").forEach((b) => {
        const end = +b.dataset.n!; const o = { v: 0 };
        gsap.to(o, { v: end, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: b, start: "top 90%", once: true }, onUpdate: () => { b.textContent = String(Math.round(o.v)); } });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section className="sec" ref={root}>
      <div className="wrap story">
        <div className="story__mark"><NoonMark size={220} /></div>
        <div>
          <span className="eyebrow">The name</span>
          <blockquote data-split>Noon is the hour when the sun stands straight above you. We make things for that light: clear, warm and without fuss.</blockquote>
          <div className="stats rv">
            {stats.map((s) => <div key={s.label}><b data-n={s.n}>{s.n}</b><span>{s.label}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
