"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NoonMark } from "./Logo";

gsap.registerPlugin(ScrollTrigger);

/** The giant footer wordmark rises letter by letter from below a mask when the footer comes into view. */
export default function FooterWord() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".lt", { yPercent: 105, clipPath: "inset(0% 0% 100% 0%)" }, {
        yPercent: 0, clipPath: "inset(-10% -10% -10% -10%)", duration: 1, ease: "expo.out", stagger: 0.07,
        scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div className="ftr__big" ref={ref} aria-hidden="true">
      <span className="lt"><NoonMark size={0} className="ftr__mark" /></span>
      {"NOON".split("").map((l, i) => <span className="lt" key={i}>{l}</span>)}
    </div>
  );
}
