import React, { useRef } from "react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "gold" | "ivory" | "outline-light" | "outline-dark";
  strength?: number;
}

export function MagneticButton({
  children,
  variant = "gold",
  strength = 0.25,
  className = "",
  ...props
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const isDesktopPointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = wrapRef.current;
      if (!el || !isDesktopPointer || prefersReducedMotion) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: GSAP_EASE.ui });
      const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: GSAP_EASE.ui });

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
        yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: wrapRef, dependencies: [isDesktopPointer, prefersReducedMotion, strength] }
  );

  const variants = {
    gold: "bg-[#C6A675] text-[#0B0B0D] hover:bg-[#D9BF94] border border-[#C6A675]",
    ivory: "bg-[#F5F0E8] text-[#0B0B0D] hover:bg-white border border-[#F5F0E8]",
    "outline-light":
      "bg-transparent text-[#F5F0E8] border border-[#F5F0E8]/30 hover:border-[#C6A675] hover:text-[#C6A675]",
    "outline-dark":
      "bg-transparent text-[#0B0B0D] border border-[#0B0B0D]/25 hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F5F0E8]",
  };

  return (
    <div ref={wrapRef} className="inline-block">
      <button
        className={`group inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-250 active:scale-[0.97] cursor-pointer disabled:opacity-45 disabled:pointer-events-none ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
