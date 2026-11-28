"use client";
import { useLayoutEffect, useEffect, type DependencyList, type RefObject } from "react";
import { gsap } from "@/lib/motion";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Runs GSAP code inside a gsap.context scoped to `scope`, and reverts it (killing tweens and
 * ScrollTriggers) on unmount or when deps change. Use gsap.matchMedia inside `setup` for
 * desktop/mobile/reduced-motion variants; it is reverted with the context.
 */
export function useGsap(scope: RefObject<HTMLElement | null>, setup: (ctx: gsap.Context) => void | (() => void), deps: DependencyList = []) {
  useIso(() => {
    if (!scope.current) return;
    const ctx = gsap.context((self) => setup(self), scope.current);
    return () => ctx.revert();
  }, deps);
}
