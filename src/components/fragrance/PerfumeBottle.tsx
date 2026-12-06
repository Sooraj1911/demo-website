import React from "react";
import { Perfume } from "@/types/perfume";
import { PerfumeAtomizer } from "@/components/fragrance/PerfumeAtomizer";

interface PerfumeBottleProps {
  perfume: Perfume;
  bottleWrapRef: React.RefObject<HTMLDivElement | null>;
  capRef: React.RefObject<HTMLDivElement | null>;
  atomizerRef: React.RefObject<HTMLDivElement | null>;
  nozzleRef: React.RefObject<HTMLSpanElement | null>;
  shadowRef: React.RefObject<HTMLDivElement | null>;
  onActivate: () => void;
  disabled?: boolean;
}

/**
 * Multi-layer interactive perfume bottle architecture:
 * 1. Bottle Shadow
 * 2. Bottle Body (crystal glass + tinted liquid core + engraved label)
 * 3. Glass Reflection Layer
 * 4. Atomizer & Nozzle (separate mechanical layer)
 * 5. Removable Cap (separate weighted magnetic cap layer)
 */
export function PerfumeBottle({
  perfume,
  bottleWrapRef,
  capRef,
  atomizerRef,
  nozzleRef,
  shadowRef,
  onActivate,
  disabled = false,
}: PerfumeBottleProps) {
  const liquidTint =
    perfume.id === "velvet-rose"
      ? "rgba(196, 134, 134, 0.58)"
      : perfume.id === "citrus-eclat"
      ? "rgba(212, 198, 128, 0.55)"
      : perfume.id === "oud-imperial"
      ? "rgba(122, 68, 32, 0.72)"
      : perfume.id === "amber-mystique"
      ? "rgba(180, 110, 42, 0.68)"
      : "rgba(155, 96, 44, 0.7)";

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <div
        ref={bottleWrapRef}
        onClick={() => {
          if (!disabled) onActivate();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            e.preventDefault();
            onActivate();
          }
        }}
        aria-label={`Experience ${perfume.name} fragrance`}
        className={`relative flex flex-col items-center will-change-transform ${
          disabled ? "cursor-default" : "cursor-pointer"
        }`}
      >
        {/* Layer 5: Removable Weighted Magnetic Cap (covers atomizer initially) */}
        <div
          ref={capRef}
          className="relative z-30 -mb-10 flex flex-col items-center will-change-transform"
        >
          <div className="h-16 w-14 rounded-t-sm border border-[#F5F0E8]/20 bg-gradient-to-r from-[#0B0B0D] via-[#262629] to-[#0B0B0D] shadow-lg">
            <div className="mx-auto mt-1 h-[1px] w-10 bg-[#C6A675]/60" />
            <div className="mt-10 h-[2px] w-full bg-[#C6A675]/75" />
          </div>
        </div>

        {/* Layer 4: Exposed Atomizer & Nozzle */}
        <PerfumeAtomizer
          atomizerRef={atomizerRef}
          nozzleRef={nozzleRef}
          accentColor={perfume.theme.accent}
        />

        {/* Layer 2 & 3: Bottle Body + Liquid Core + Glass Reflections + Label */}
        <div className="relative z-20 h-64 w-44 overflow-hidden rounded-t-xl rounded-b-md border border-[#0B0B0D]/20 bg-gradient-to-b from-white/75 via-white/40 to-white/65 shadow-[0_24px_48px_-14px_rgba(11,11,13,0.28)] backdrop-blur-xs sm:h-72 sm:w-48">
          {/* Thick Glass Wall Inner Rim */}
          <div className="pointer-events-none absolute inset-2 rounded-t-lg rounded-b-sm border border-[#0B0B0D]/10" />

          {/* Liquid Core */}
          <div
            style={{ backgroundColor: liquidTint }}
            className="absolute inset-x-3 bottom-4 top-8 rounded-t-md rounded-b-xs transition-colors duration-500"
          >
            {/* Subtle Liquid Meniscus Highlight */}
            <div className="h-1 w-full bg-white/40" />
          </div>

          {/* Heavy Crystal Base */}
          <div className="absolute inset-x-0 bottom-0 h-4 border-t border-[#0B0B0D]/10 bg-white/60" />

          {/* Front Metallic Label Plaque */}
          <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 border border-[#C6A675]/70 bg-[#F5F0E8] px-3 py-4 text-center shadow-sm">
            <span className="block text-[8px] font-medium tracking-[0.3em] uppercase text-[#8B542F]">
              MAISON KOVA
            </span>
            <span className="mt-1.5 block font-editorial text-sm font-medium tracking-wide text-[#0B0B0D]">
              {perfume.name}
            </span>
            <span className="mt-1 block text-[7px] tracking-[0.2em] uppercase text-[#6E6459]">
              EXTRAIT DE PARFUM
            </span>
          </div>

          {/* Layer 3: Specular Glass Reflection */}
          <div className="pointer-events-none absolute inset-y-0 left-3 w-4 bg-gradient-to-r from-white/55 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-2 w-1.5 bg-gradient-to-l from-white/40 to-transparent" />
        </div>
      </div>

      {/* Layer 1: Realistic Ground Contact Shadow */}
      <div
        ref={shadowRef}
        className="mt-3 h-4 w-40 rounded-full bg-[#0B0B0D]/22 blur-md will-change-transform"
      />
    </div>
  );
}
