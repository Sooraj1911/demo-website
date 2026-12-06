import React, { useRef } from "react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallax?: boolean;
  priority?: boolean;
}

export function RevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  parallax = false,
  priority = false,
}: RevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      const img = imgRef.current;
      if (!container || !img || prefersReducedMotion) return;

      gsap.fromTo(
        container,
        { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.15 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.15,
          ease: GSAP_EASE.ui,
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          img,
          { scale: 1.1, yPercent: -5 },
          {
            scale: 1.1,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          img,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.25,
            ease: GSAP_EASE.ui,
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    },
    { scope: containerRef, dependencies: [parallax, prefersReducedMotion] }
  );

  return (
    <div
      ref={containerRef}
      data-cursor="media"
      className={`overflow-hidden ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
