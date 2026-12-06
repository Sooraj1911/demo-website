import React, { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/utils/gsapConfig";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}

export function scrollToTarget(target: string | number) {
  if (typeof window === "undefined") return;
  if (typeof target === "number" || target === "#top") {
    const pos = typeof target === "number" ? target : 0;
    if (window.__lenis) {
      window.__lenis.scrollTo(pos, { duration: 1.25 });
    } else {
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
    return;
  }

  const el = document.querySelector(target);
  if (!el) return;

  if (window.__lenis) {
    window.__lenis.scrollTo(el as HTMLElement, { duration: 1.25 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
