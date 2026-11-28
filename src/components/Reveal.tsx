"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

/**
 * Once-only entrance motion for every page:
 * - [data-split] headings rise line by line from behind a clip-path mask, 60 ms apart
 * - .rv blocks fade up; blocks inside a grid are staggered by column (80 ms per column)
 * - [data-drift] grids: alternate columns drift a little slower while scrolling (desktop)
 * Nothing runs when the visitor prefers reduced motion.
 */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const splits: SplitText[] = [];
    const triggers: ScrollTrigger[] = [];
    let io: IntersectionObserver | null = null;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      io = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io!.unobserve(el);
          if (el.dataset.split !== undefined) {
            const st = SplitText.create(el, { type: "lines", linesClass: "mline" });
            splits.push(st);
            el.style.visibility = "visible";
            gsap.fromTo(st.lines,
              { clipPath: "inset(0% -5% 100% -5%)", y: "0.35em" },
              { clipPath: "inset(-25% -5% -25% -5%)", y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, onComplete: () => st.revert() });
          } else {
            el.classList.add("in");
          }
        });
      }, { rootMargin: "0px 0px -8% 0px" });

      document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el) => {
        const grid = el.parentElement;
        if (grid && getComputedStyle(grid).display === "grid") {
          const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
          const i = [...grid.children].indexOf(el);
          el.style.transitionDelay = `${(i % cols) * 80}ms`;
        }
        el.classList.add("pre"); io!.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => { el.style.visibility = "hidden"; io!.observe(el); });

      if (matchMedia("(min-width: 861px)").matches) {
        document.querySelectorAll<HTMLElement>("[data-drift]").forEach((grid) => {
          const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
          const slow = [...grid.children].filter((_, i) => i % cols % 2 === 1).map((c) => c.firstElementChild ?? c);
          const tw = gsap.fromTo(slow, { y: 0 }, { y: 48, ease: "none", scrollTrigger: { trigger: grid, start: "top bottom", end: "bottom top", scrub: true } });
          if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
        });
      }
    };
    // Split only after fonts load, so line breaks match the final layout.
    const t = setTimeout(() => { (document.fonts?.ready ?? Promise.resolve()).then(run); }, 30);
    return () => {
      cancelled = true; clearTimeout(t); io?.disconnect();
      splits.forEach((s) => s.revert()); triggers.forEach((x) => x.kill());
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => { el.style.visibility = ""; });
    };
  }, [path]);
  return null;
}
