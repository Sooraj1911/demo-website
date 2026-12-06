import React, { useRef } from "react";
import { gsap, SplitText, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface AnimatedTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  splitBy?: "chars" | "words" | "lines";
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function AnimatedText({
  children,
  as: Tag = "div",
  splitBy = "words",
  className = "",
  delay = 0,
  stagger = 0.04,
  immediate = false,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || prefersReducedMotion) return;

      const split = new SplitText(el, {
        type: splitBy === "chars" ? "chars,words" : splitBy,
      });

      const targets =
        splitBy === "chars"
          ? split.chars
          : splitBy === "lines"
          ? split.lines
          : split.words;

      gsap.from(targets, {
        y: splitBy === "chars" ? 36 : 26,
        opacity: 0,
        duration: 0.85,
        stagger,
        delay,
        ease: GSAP_EASE.ui,
        scrollTrigger: immediate
          ? undefined
          : {
              trigger: el,
              start: "top 88%",
              once: true,
            },
      });

      return () => {
        split.revert();
      };
    },
    { scope: containerRef, dependencies: [splitBy, delay, stagger, immediate, prefersReducedMotion] }
  );

  return (
    <Tag ref={containerRef} className={className}>
      {children}
    </Tag>
  );
}
