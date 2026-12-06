import React, { useRef } from "react";
import { gsap, SplitText, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface HeroAnimationProps {
  children: (refs: {
    videoWrapRef: React.RefObject<HTMLDivElement | null>;
    contentRef: React.RefObject<HTMLDivElement | null>;
    headingRef: React.RefObject<HTMLHeadingElement | null>;
    taglineRef: React.RefObject<HTMLParagraphElement | null>;
    ctaRef: React.RefObject<HTMLDivElement | null>;
    scrollHintRef: React.RefObject<HTMLButtonElement | null>;
  }) => React.ReactNode;
}

/**
 * Coordinates the single GSAP entry timeline and scroll-out parallax
 * for the fullscreen continuous VideoHero.
 */
export function HeroAnimation({ children }: HeroAnimationProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLButtonElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const split = headingRef.current
        ? new SplitText(headingRef.current, { type: "words,chars" })
        : null;

      // Single coordinated entry timeline
      const tl = gsap.timeline({ defaults: { ease: GSAP_EASE.ui } });

      if (videoWrapRef.current) {
        tl.fromTo(
          videoWrapRef.current,
          { opacity: 0.25, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 1.2, ease: GSAP_EASE.cinematic },
          0
        );
      }

      if (split) {
        tl.from(
          split.words,
          {
            y: 36,
            opacity: 0,
            duration: 0.85,
            stagger: 0.06,
          },
          0.25
        );
      }

      if (taglineRef.current) {
        tl.from(
          taglineRef.current,
          { y: 22, opacity: 0, duration: 0.75 },
          0.55
        );
      }

      if (ctaRef.current) {
        tl.from(
          ctaRef.current.children,
          { y: 18, opacity: 0, duration: 0.65, stagger: 0.1 },
          0.75
        );
      }

      if (scrollHintRef.current) {
        tl.from(
          scrollHintRef.current,
          { opacity: 0, y: 10, duration: 0.6 },
          0.95
        );
      }

      // Scroll-down parallax & natural fade into the interactive spray section
      if (scopeRef.current && contentRef.current && videoWrapRef.current) {
        gsap.to(contentRef.current, {
          y: -60,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: scopeRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(videoWrapRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: scopeRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      return () => {
        split?.revert();
      };
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <div ref={scopeRef} className="relative">
      {children({
        videoWrapRef,
        contentRef,
        headingRef,
        taglineRef,
        ctaRef,
        scrollHintRef,
      })}
    </div>
  );
}
