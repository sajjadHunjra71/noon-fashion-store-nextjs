"use client";
import { gsap } from "gsap";

/** Fly a small copy of a product image into the bag icon. */
export function flyToBag(from: Element | null | undefined, src: string) {
  if (typeof window === "undefined" || !from) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bag = document.querySelector(".bag__n") || document.querySelector(".bag");
  if (!bag) return;
  const a = from.getBoundingClientRect();
  const b = bag.getBoundingClientRect();
  // If the header is tucked away, it slides back in for the add, so aim where the bag will be.
  const hidden = document.querySelector<HTMLElement>(".hdr.hide");
  const shift = hidden ? hidden.offsetHeight : 0;
  const size = Math.min(120, Math.max(64, a.width * 0.5));
  const el = document.createElement("div");
  el.className = "fly";
  el.style.cssText = `left:${a.left + a.width / 2 - size / 2}px;top:${a.top + a.height / 2 - size * 0.625}px;width:${size}px;height:${size * 1.25}px`;
  el.innerHTML = `<img src="${src}" alt="">`;
  document.body.appendChild(el);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + shift + b.height / 2 - (a.top + a.height / 2);
  gsap.timeline({ onComplete: () => el.remove() })
    .fromTo(el, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: "power2.out" })
    .to(el, { x: dx, duration: 0.6, ease: "power2.inOut" }, ">")
    .to(el, { y: dy, duration: 0.6, ease: "back.in(1.4)" }, "<")
    .to(el, { scale: 0.15, opacity: 0.2, duration: 0.6, ease: "power2.in" }, "<");
}
