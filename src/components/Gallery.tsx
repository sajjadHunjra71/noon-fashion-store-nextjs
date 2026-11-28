"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { useDialog } from "@/hooks/useDialog";

const alt = (p: Product, i: number) =>
  i === 0 ? `${p.name} in ${p.colour}` : p.category === "clothes" ? `${p.name} worn in the lookbook` : `${p.name}, close-up`;
const isPhone = () => matchMedia("(max-width: 860px)").matches;

/** Desktop: thumbnails + crossfading stage with hover zoom. Phone: swipe track, tap opens a pannable zoom view. */
export default function Gallery({ p, trackRef }: { p: Product; trackRef: React.RefObject<HTMLDivElement | null> }) {
  const imgs = [...new Set(p.images)];
  const [cur, setCur] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [box, setBox] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const lb = useRef<HTMLDivElement>(null);
  useDialog(lb, box, () => setBox(false));

  const go = (i: number) => {
    setCur(i);
    const t = trackRef.current;
    if (t && isPhone()) t.scrollTo({ left: i * t.clientWidth, behavior: "smooth" });
  };
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
    stage.current.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  useEffect(() => {
    if (!box || !lb.current) return;
    const el = lb.current;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 3;
  }, [box]);

  return (
    <>
      {imgs.length > 1 && (
        <div className="thumbs" aria-label="Choose image">
          {imgs.map((src, i) => (
            <button key={src} aria-current={cur === i} aria-label={`Image ${i + 1} of ${imgs.length}`} onClick={() => go(i)} onMouseEnter={() => go(i)}>
              <Image src={src} alt="" width={88} height={110} sizes="88px" />
            </button>
          ))}
        </div>
      )}
      <div className="gallery">
        <div
          ref={stage}
          className={`gallery__stage ${zoom ? "zoom" : ""}`}
          onPointerEnter={(e) => e.pointerType === "mouse" && setZoom(true)}
          onPointerLeave={() => setZoom(false)}
          onPointerMove={move}
        >
          <div className="gallery__track" ref={trackRef} onScroll={(e) => { if (isPhone()) setCur(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)); }}>
            {imgs.map((src, i) => (
              <button type="button" className={`gallery__slide ${cur === i ? "on" : ""}`} key={src} aria-label={`Zoom image ${i + 1}`} tabIndex={cur === i ? 0 : -1} onClick={() => { if (isPhone()) { setCur(i); setBox(true); } }}>
                <Image src={src} alt={alt(p, i)} fill sizes="(max-width: 860px) 100vw, 620px" priority={i === 0} />
              </button>
            ))}
          </div>
          <span className="gallery__hint" aria-hidden="true">{imgs.length > 1 ? `${cur + 1} / ${imgs.length}` : ""}</span>
        </div>
        {imgs.length > 1 && <div className="gallery__dots" aria-hidden="true">{imgs.map((_, i) => <i key={i} className={cur === i ? "on" : ""} />)}</div>}
      </div>
      {box && (
        <div className="lightbox" ref={lb} role="dialog" aria-modal="true" aria-label="Zoomed image">
          <button className="lightbox__close link" onClick={() => setBox(false)}>Close</button>
          <img src={imgs[cur]} alt={alt(p, cur)} />
        </div>
      )}
    </>
  );
}
