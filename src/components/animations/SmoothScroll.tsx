"use client";

import React, { useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

declare global {
  interface Window {
    __goToSlideById?: (id: string) => void;
    __goToSlideIndex?: (index: number) => void;
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    // SlideDeck handles full-viewport slide transitions cleanly.
  }, [prefersReducedMotion]);

  return <>{children}</>;
}

/**
 * Navigates to a target slide by section selector (e.g. "#collection", "#top")
 * using the SlideDeck controller when mounted, with smooth scroll fallback.
 */
export function scrollToSection(href: string) {
  if (typeof window === "undefined") return;

  if (href === "#" || href === "#top" || href === "#hero") {
    if (window.__goToSlideIndex) {
      window.__goToSlideIndex(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const id = href.replace(/^#/, "");
  if (window.__goToSlideById) {
    window.__goToSlideById(id);
    return;
  }

  const target = document.querySelector(href);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
