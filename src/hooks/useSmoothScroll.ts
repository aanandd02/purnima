"use client";

import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";

let sharedLenis: Lenis | null = null;

export function setSmoothScrollPaused(paused: boolean) {
  if (!sharedLenis) return;
  if (paused) {
    sharedLenis.stop();
  } else {
    sharedLenis.start();
  }
}

export function scrollToTarget(target: string | number | HTMLElement) {
  if (sharedLenis) {
    sharedLenis.scrollTo(target, { duration: 1.25 });
    return;
  }

  if (typeof target === "string") {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: "smooth" });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.8,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    sharedLenis = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Intercept hash anchor clicks for silky Lenis scrolling
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { duration: 1.25 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (sharedLenis === lenis) {
        sharedLenis = null;
      }
    };
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    scrollToTarget(target);
  }, []);

  return { scrollTo, lenis: lenisRef };
}
