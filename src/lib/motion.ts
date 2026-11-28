"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** One timing system for the whole store. Keep CSS --ease in step with EASE. */
export const EASE = { out: "expo.out", inOut: "power3.inOut", soft: "power2.out" } as const;
export const DUR = { fast: 0.35, base: 0.6, slow: 0.9 } as const;
export const STAGGER = 0.06;

/** Breakpoints shared with globals.css (860px = phone/tablet layout). */
export const MQ = {
  desktop: "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 860px) and (prefers-reduced-motion: no-preference)",
  calm: "(prefers-reduced-motion: reduce)",
} as const;

export const prefersReduced = () =>
  typeof window !== "undefined" && matchMedia(MQ.calm).matches;

export { gsap, ScrollTrigger };
