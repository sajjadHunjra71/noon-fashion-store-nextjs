"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { cutOf, formatPKR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useUI } from "@/lib/ui";
import { flyToBag } from "@/lib/fly";
import { useGsap } from "@/hooks/useGsap";
import { gsap, MQ } from "@/lib/motion";

const SIZES = "(max-width: 860px) 50vw, (max-width: 1100px) 33vw, 25vw";
/** A sensible default for the one-tap add: M, 50 ml, 41, or the only size. */
const quickSize = (p: Product) => p.sizes?.find((s) => s === "M" || s === "50 ml" || s === "41") ?? p.sizes?.[0];

/**
 * Product card with a 3D turn: as the card travels up the screen the cut-out product swings from
 * one side to the other in perspective, a light sheen slides across it and its floor shadow
 * stretches with the turn. On desktop it also leans gently toward the pointer.
 */
export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const add = useCart((s) => s.add);
  const openQuick = useUI((s) => s.openQuick);
  const root = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const quick = quickSize(p);
  const cut = cutOf(p);

  useGsap(root, () => {
    const mm = gsap.matchMedia();
    const turn = (deg: number) => {
      const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.7 };
      gsap.fromTo(".pcard__obj", { rotateY: -deg, rotateX: 9, z: -70, yPercent: 4 }, { rotateY: deg, rotateX: -5, z: 0, yPercent: -4, ease: "none", scrollTrigger: st });
      gsap.fromTo(".pcard__sheen", { backgroundPosition: "130% 0" }, { backgroundPosition: "-30% 0", ease: "none", scrollTrigger: st });
      gsap.fromTo(".pcard__shadow", { scaleX: 0.7, xPercent: 12, opacity: 0.55 }, { keyframes: { scaleX: [0.7, 1, 0.7], xPercent: [12, 0, -12], opacity: [0.55, 0.9, 0.55] }, ease: "none", scrollTrigger: st });
    };
    mm.add(MQ.desktop, () => turn(26));
    mm.add(MQ.mobile, () => turn(18));
  });

  const lean = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !tilt.current) return;
    const r = tilt.current.getBoundingClientRect();
    tilt.current.style.setProperty("--tx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    tilt.current.style.setProperty("--ty", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const rest = () => { tilt.current?.style.setProperty("--tx", "0"); tilt.current?.style.setProperty("--ty", "0"); };

  return (
    <div className="pcard" data-flip={p.slug} ref={root}>
      <Link href={`/product/${p.slug}`} aria-label={`${p.name}, ${p.colour}, ${formatPKR(p.price)}`}>
        <div className="pcard__shot" onPointerMove={lean} onPointerLeave={rest}>
          {p.tag && <span className="pcard__tag">{p.tag}</span>}
          <span className="pcard__shadow" aria-hidden="true" />
          <div className="pcard__tilt" ref={tilt}>
            <div className="pcard__obj">
              <Image src={cut} alt="" fill sizes={SIZES} priority={eager} />
              <span className="pcard__sheen" style={{ WebkitMaskImage: `url(${cut})`, maskImage: `url(${cut})` }} aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="pcard__meta">
          <div className="pcard__name">{p.name}<small>{p.colour}</small></div>
          <div className="price">{formatPKR(p.price)}</div>
        </div>
      </Link>
      <button className="pcard__quick" onClick={() => openQuick(p.slug)}>Quick view</button>
      <button className="plus pcard__add" aria-label={`Quick add ${p.name}, ${quick}`} onClick={(e) => {
        add(p.slug, quick);
        flyToBag(e.currentTarget.parentElement?.querySelector(".pcard__shot"), p.images[0]);
      }} />
    </div>
  );
}
