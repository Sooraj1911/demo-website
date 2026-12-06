import { useEffect, useRef } from "react";
import { gsap, GSAP_EASE } from "@/utils/gsapConfig";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const isDesktopPointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || !isDesktopPointer || prefersReducedMotion) return;

    const xTo = gsap.quickTo(ring, "x", { duration: 0.25, ease: GSAP_EASE.ui });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.25, ease: GSAP_EASE.ui });

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        gsap.to(ring, { opacity: 0, duration: 0.15 });
        return;
      }

      const isMedia = Boolean(target?.closest("[data-cursor='media']"));
      gsap.to(ring, {
        opacity: 1,
        scale: isMedia ? 2.1 : 1,
        duration: 0.2,
        ease: GSAP_EASE.button,
      });

      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onLeave = () => {
      gsap.to(ring, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isDesktopPointer, prefersReducedMotion]);

  if (!isDesktopPointer || prefersReducedMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C6A675]/75 opacity-0 mix-blend-difference"
    />
  );
}
