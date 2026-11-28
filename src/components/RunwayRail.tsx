"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { looks, bySlug, formatPKR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { flyToBag } from "@/lib/fly";

// Depth stops for d = -1 (leaving past the rail) .. 5 (arriving out of the haze).
const KX = [1.2, 0.744, 0.496, 0.346, 0.235, 0.15, 0.085];
const KF = [1.14, 0.9, 0.79, 0.715, 0.662, 0.626, 0.6];
const KH = [1.18, 0.83, 0.574, 0.436, 0.334, 0.258, 0.19];
const KB = [0, 0, 1.5, 4, 8, 12, 17];
const KO = [1, 1, 1, 1, 0.86, 0.5, 0];
const N = looks.length;
const wrap = (x: number, n: number) => ((x % n) + n) % n;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const pieces: Product[] = looks.flatMap((l) => l.pieces.map((s) => bySlug(s)!));

export default function RunwayRail() {
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const api = useRef<{ go: (d: number) => void }>({ go: () => {} });
  const [cur, setCur] = useState(0);
  const add = useCart((s) => s.add);

  useEffect(() => {
    const stage = stageRef.current!, rail = railRef.current!, roll = rollRef.current!, ring = ringRef.current!;
    const people = [...stage.querySelectorAll<HTMLElement>(".m")].map((e) => ({ e, r: 0.33, f: "", o: "" }));
    const cards = [...rail.querySelectorAll<HTMLElement>(".rcard")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, base = 0, cardS = 0, side = false, dirty = true, p = 0, target = 0, last = 0, raf = 0, shown = -1, out = 0;

    people.forEach((m) => {
      const img = m.e.querySelector("img")!;
      const set = () => { if (img.naturalWidth) { m.r = img.naturalWidth / img.naturalHeight; size(); } };
      if (img.complete) set(); else img.addEventListener("load", set, { once: true });
    });

    function size() {
      W = stage.clientWidth; H = stage.clientHeight; base = H * 1.2; side = innerWidth <= 860;
      people.forEach((m) => { m.e.style.width = base * m.r + "px"; m.e.style.height = base + "px"; });
      cardS = side ? 170 : rail.clientHeight / 2.5;
      cards.forEach((c) => { c.style.height = side ? "100%" : cardS + "px"; });
      dirty = true;
    }
    function paint() {
      const sc = side ? 0.84 : 1;
      people.forEach((m, i) => {
        let d = wrap(i - p, N); if (d > N - 1) d -= N;
        const k = clamp(d + 1, 0, 6), a = Math.floor(k), b = Math.min(6, a + 1), t = k - a;
        const mix = (A: number[]) => A[a] + (A[b] - A[a]) * t;
        const back = clamp(d, 0, 2) / 2; // 0 for the front look, 1 for looks two steps back
        const h = mix(KH) * H * sc * (1 - 0.16 * out * back), s = h / base, w = h * m.r;
        const x = (side ? mix(KX) * 0.92 + 0.06 : 0.26 + mix(KX) * 0.74) * W - w / 2;
        const y = mix(KF) * H - h - out * H * (0.16 * (1 - back) + 0.04 * back);
        m.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`;
        const f = (mix(KB) + out * 7 * back) / s, fs = f < 0.2 ? "none" : `blur(${f.toFixed(1)}px)`, o = mix(KO).toFixed(3);
        if (fs !== m.f) { m.f = fs; m.e.style.filter = fs; }
        if (o !== m.o) { m.o = o; m.e.style.opacity = o; }
        m.e.style.zIndex = String(100 - Math.round(d * 10));
        m.e.setAttribute("aria-hidden", Math.round(d) === 0 ? "false" : "true");
      });
      const all = cardS * cards.length;
      cards.forEach((c, i) => {
        let y = wrap(i * cardS - p * 2 * cardS, all); if (y > all - cardS) y -= all;
        c.style.transform = side ? `translate3d(${y.toFixed(1)}px,0,0)` : `translate3d(0,${y.toFixed(1)}px,0)`;
      });
      const lh = (roll.firstChild as HTMLElement).offsetHeight;
      roll.style.transform = `translate3d(0,${(-wrap(p, N) * lh).toFixed(1)}px,0)`;
      const now = wrap(Math.round(p), N);
      if (now !== shown) { shown = now; setCur(now); }
    }

    let mx = 0, my = 0, cx = 0, cy = 0, down = false, sx = 0, st = 0, moved = 0, wheelT = 0;
    function frame(now: number) {
      const dt = Math.min(50, now - last) || 16; last = now;
      const was = p;
      if (calm) p = target; else p += (target - p) * (1 - Math.exp(-dt * 0.0072));
      if (Math.abs(target - p) < 0.0004) p = target;
      if (p !== was || dirty) { dirty = false; paint(); }
      cx += (mx - cx) * 0.3; cy += (my - cy) * 0.3;
      ring.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      raf = requestAnimationFrame(frame);
    }
    const pull = () => Math.max(150, W * 0.2);
    const onUi = (e: Event) => !!(e.target as HTMLElement).closest("a,button");
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") ring.classList.add("show"); };
    const leave = () => ring.classList.remove("show");
    const move = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
      stage.classList.toggle("over-ui", onUi(e));
      if (!down) return;
      const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); target = st + dx / pull();
    };
    const pdown = (e: PointerEvent) => {
      if (onUi(e) || e.button !== 0) return;
      down = true; sx = e.clientX; st = target; moved = 0; stage.setPointerCapture(e.pointerId); ring.classList.add("drag");
    };
    const release = (e: PointerEvent) => {
      if (!down) return; down = false; ring.classList.remove("drag");
      if (moved < 6) {
        const hit = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.classList?.contains("m")) as HTMLElement | undefined;
        if (hit) { const d = Math.round(wrap(+hit.dataset.i! - target, N)); if (d > 0 && d < N) target = Math.round(target) + d; }
      } else target = Math.round(target);
    };
    // Only sideways wheel/trackpad moves the line, so normal vertical page scroll is never trapped.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); target += clamp(e.deltaX, -120, 120) / 420;
      clearTimeout(wheelT); wheelT = window.setTimeout(() => { target = Math.round(target); }, 150);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); target = Math.round(target) + 1; }
      if (e.key === "ArrowLeft") { e.preventDefault(); target = Math.round(target) - 1; }
    };
    api.current.go = (d) => { target = Math.round(target) + d; };
    // Phones: swiping the product strip also walks the line (left = next look).
    let rdown = false, rsx = 0, rst = 0;
    const rpd = (e: PointerEvent) => { if (!side || (e.target as HTMLElement).closest("button")) return; rdown = true; rsx = e.clientX; rst = target; };
    const rpm = (e: PointerEvent) => { if (rdown) target = rst - (e.clientX - rsx) / (2 * cardS); };
    let rmoved = false;
    const rpu = (e: PointerEvent) => { if (rdown) { rdown = false; rmoved = Math.abs(e.clientX - rsx) > 6; target = Math.round(target); } };
    const rclick = (e: MouseEvent) => { if (rmoved) { e.preventDefault(); e.stopPropagation(); rmoved = false; } };
    rail.addEventListener("click", rclick, true);
    rail.addEventListener("pointerdown", rpd); addEventListener("pointermove", rpm); addEventListener("pointerup", rpu); addEventListener("pointercancel", rpu);
    // Scrolling out of the hero pushes the line further back while the front look lifts away faster.
    const outTrig = calm ? null : ScrollTrigger.create({ trigger: stage.closest(".runway"), start: "top top", end: "bottom top", onUpdate: (self) => { out = self.progress; dirty = true; } });
    // Hand-off: the headline lifts away and the hero frame narrows slightly as the marquee takes over.
    const runway = stage.closest<HTMLElement>(".runway")!;
    const handoff = calm ? null : gsap.timeline({ scrollTrigger: { trigger: runway, start: "top top", end: "bottom top", scrub: true } })
      .to(runway.querySelector(".stage__intro"), { yPercent: -35, opacity: 0, ease: "none" }, 0)
      .fromTo(stage, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: innerWidth > 860 ? "inset(0% 2.5% 6% 2.5%)" : "inset(0% 0% 0% 0%)", ease: "none" }, 0);
    // One small nudge on first load so people discover the line can be dragged.
    let nudge = 0, nudge2 = 0;
    if (!calm) {
      let seen = false;
      try { seen = sessionStorage.getItem("noon-nudge") === "1"; sessionStorage.setItem("noon-nudge", "1"); } catch {}
      if (!seen) { nudge = window.setTimeout(() => { if (target === 0) target = 0.09; nudge2 = window.setTimeout(() => { if (Math.abs(target - 0.09) < 0.001) target = 0; }, 650); }, 1200); }
    }
    stage.addEventListener("pointerenter", enter); stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointermove", move); stage.addEventListener("pointerdown", pdown);
    stage.addEventListener("pointerup", release); stage.addEventListener("pointercancel", release);
    stage.addEventListener("wheel", wheel, { passive: false }); stage.addEventListener("keydown", key);
    addEventListener("resize", size);
    size(); raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); removeEventListener("resize", size); outTrig?.kill(); handoff?.scrollTrigger?.kill(); handoff?.kill(); clearTimeout(nudge); clearTimeout(nudge2);
      rail.removeEventListener("pointerdown", rpd); rail.removeEventListener("click", rclick, true); removeEventListener("pointermove", rpm); removeEventListener("pointerup", rpu); removeEventListener("pointercancel", rpu);
      stage.removeEventListener("pointerenter", enter); stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointermove", move); stage.removeEventListener("pointerdown", pdown);
      stage.removeEventListener("pointerup", release); stage.removeEventListener("pointercancel", release);
      stage.removeEventListener("wheel", wheel); stage.removeEventListener("keydown", key);
    };
  }, []);

  const look = looks[cur];
  return (
    <section className="runway" aria-label="Summer lookbook">
      <div className="stage__intro">
        <p className="eyebrow" style={{ margin: 0 }}>Summer 2027 · Six looks</p>
        <h1 className="display"><span className="hero-line">Dressed for the</span><span className="hero-line">hour of <em>noon.</em></span></h1>
        <p>Washed linen, long coats and soft pleats, cut in Lahore for heat that lasts all day.</p>
      </div>
      <div ref={stageRef} className="stage" tabIndex={0} aria-label="Runway. Drag, swipe or use the arrow keys to walk the line.">
        <div className="stage__line">
          {looks.map((l, i) => (
            <div className="m" data-i={i} key={l.n}>
              <img src={`/media/looks/l${l.n}.webp`} alt={`Look ${l.n}: ${l.title}`} draggable={false} fetchPriority={i < 3 ? "high" : "auto"} />
            </div>
          ))}
        </div>
        <div className="stage__tag">
          <div className="lookno" aria-live="polite">
            <span>Look</span>
            <span className="win"><span className="roll" ref={rollRef}>{[...looks, looks[0]].map((l, i) => <b key={i}>{String(l.n).padStart(2, "0")}</b>)}</span></span>
            <span className="of">/ 06</span>
          </div>
          <div className="stage__title"><span key={cur} className="page-in">{look.title}</span></div>
        </div>
        <div className="stage__ctl">
          <span className="stage__hint">Drag to walk the line</span>
          <button className="circ" aria-label="Previous look" onClick={() => api.current.go(-1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button className="circ" aria-label="Next look" onClick={() => api.current.go(1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
        <div className="ring" ref={ringRef} aria-hidden="true">Drag</div>
      </div>
      <aside className="rail" ref={railRef} aria-label="Pieces in this look">
        <span className="rail__swipe" aria-hidden="true">Swipe</span>
        <div className="rail__head"><span className="eyebrow">In this look</span><Link className="eyebrow" href="/shop/clothes">Shop all</Link></div>
        {pieces.map((p) => (
          <article className="rcard" key={p.slug}>
            <Link href={`/product/${p.slug}`} className="rcard__shot"><img src={p.images[0]} alt={p.name} loading="lazy" /></Link>
            <div className="rcard__meta">
              <h3><Link href={`/product/${p.slug}`}>{p.name}</Link></h3>
              <span className="price">{formatPKR(p.price)}</span>
              <button className="plus" aria-label={`Add ${p.name}, size M, to bag`} onClick={(e) => {
                add(p.slug, p.sizes?.includes("M") ? "M" : p.sizes?.[0]);
                flyToBag(e.currentTarget.closest(".rcard")?.querySelector(".rcard__shot"), p.images[0]);
              }} />
            </div>
          </article>
        ))}
      </aside>
    </section>
  );
}
