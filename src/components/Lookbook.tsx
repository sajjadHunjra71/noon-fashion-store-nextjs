"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { bySlug, formatPKR, looks } from "@/lib/products";
import { useGsap } from "@/hooks/useGsap";
import { gsap, MQ } from "@/lib/motion";

// Where each look's two pieces sit on the photo (top garment, then bottom/second piece), in % of the image box.
const SPOTS: [number, number][][] = [
  [[50, 30], [50, 66]],
  [[42, 34], [56, 74]],
  [[50, 30], [50, 64]],
  [[48, 30], [50, 66]],
  [[50, 30], [52, 46]],
  [[52, 36], [50, 52]],
];
const SIZES = [[272, 834], [272, 803], [285, 845], [272, 799], [288, 843], [279, 839]];

/** "The six looks": a pinned sideways walk through the season. Each look has hotspots for its two pieces. */
export default function Lookbook() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<string | null>(null);

  useGsap(root, () => {
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - innerWidth;
      const tween = gsap.to(t, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      // Each look scales and unclips into place as it reaches the centre; the caption follows a beat later.
      gsap.utils.toArray<HTMLElement>(".lb__look", t).forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 85%", end: "center 55%", scrub: true } });
        tl.fromTo(el.querySelector(".lb__img"), { scale: 1.12, clipPath: "inset(14% 10% 14% 10%)" }, { scale: 1, clipPath: "inset(0% 0% 0% 0%)", ease: "none" })
          .fromTo(el.querySelector(".lb__num"), { xPercent: 30, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "none" }, 0)
          .fromTo(el.querySelectorAll(".lb__cap > *"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, ease: "none" }, 0.35);
      });
      gsap.fromTo(".lb__bar i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: true } });
    });
    mm.add(MQ.mobile, () => {
      gsap.utils.toArray<HTMLElement>(".lb__look", track.current).forEach((el) => {
        gsap.fromTo(el.querySelector(".lb__img"), { scale: 1.06 }, { scale: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      });
    });
  });

  return (
    <section ref={root} className="lb" aria-label="The six looks">
      <div className="lb__head wrap">
        <span className="eyebrow">Summer 2027</span>
        <h2 className="display">The six <em>looks</em></h2>
        <p>Tap a point on any look to see the piece.</p>
      </div>
      <div className="lb__viewport">
        <div className="lb__track" ref={track}>
          <div className="lb__intro" aria-hidden="true"><span className="display">Walk<br /><em>the season</em></span></div>
          {looks.map((l, i) => {
            const pieces = l.pieces.map((s) => bySlug(s)!);
            const [w, h] = SIZES[i];
            return (
              <article className="lb__look" key={l.n}>
                <span className="lb__num display" aria-hidden="true">{String(l.n).padStart(2, "0")}</span>
                <div className="lb__img">
                  <Image src={`/media/looks/l${l.n}.webp`} alt={`Look ${l.n}: ${pieces.map((p) => p.name).join(" and ")}`} width={w} height={h} sizes="(max-width: 860px) 46vw, 300px" />
                  {pieces.map((p, k) => {
                    const id = `${l.n}-${k}`;
                    const [x, y] = SPOTS[i][k];
                    return (
                      <div className={`hot ${spot === id ? "on" : ""} ${x > 50 ? "left" : ""}`} key={p.slug} style={{ left: `${x}%`, top: `${y}%` }}>
                        <button className="hot__dot" aria-expanded={spot === id} aria-label={`${p.name}, ${formatPKR(p.price)}`} onClick={() => setSpot(spot === id ? null : id)} />
                        <Link href={`/product/${p.slug}`} className="hot__card" tabIndex={spot === id ? 0 : -1}>
                          <b>{p.name}</b><span className="price">{formatPKR(p.price)}</span><i aria-hidden="true">View →</i>
                        </Link>
                      </div>
                    );
                  })}
                </div>
                <div className="lb__cap">
                  <span className="eyebrow">Look {String(l.n).padStart(2, "0")}</span>
                  <h3 className="display">{l.title}</h3>
                  <p>{pieces.map((p) => p.name).join(" + ")} · <span className="price">{formatPKR(pieces.reduce((a, p) => a + p.price, 0))}</span></p>
                </div>
              </article>
            );
          })}
          <div className="lb__end">
            <p className="display">Every piece, <em>one place.</em></p>
            <Link href="/shop/clothes" className="btn">Shop clothes</Link>
          </div>
        </div>
      </div>
      <div className="lb__bar wrap" aria-hidden="true"><i /></div>
    </section>
  );
}
