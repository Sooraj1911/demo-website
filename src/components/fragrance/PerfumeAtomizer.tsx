import React from "react";

interface PerfumeAtomizerProps {
  atomizerRef: React.RefObject<HTMLDivElement | null>;
  nozzleRef: React.RefObject<HTMLSpanElement | null>;
  accentColor: string;
}

/**
 * Separate mechanical atomizer and nozzle layer seated beneath the removable cap.
 * Exposes nozzleRef so SprayParticleCanvas computes exact spray origin coordinates.
 */
export function PerfumeAtomizer({
  atomizerRef,
  nozzleRef,
  accentColor,
}: PerfumeAtomizerProps) {
  return (
    <div
      ref={atomizerRef}
      className="relative z-10 mx-auto flex flex-col items-center will-change-transform"
    >
      {/* Pressable Pump Head */}
      <div
        style={{
          background: `linear-gradient(90deg, #9A7C4F 0%, ${accentColor} 45%, #E7D4B0 70%, #8A6D42 100%)`,
        }}
        className="relative h-7 w-9 rounded-t-[2px] border border-[#0B0B0D]/20 shadow-inner"
      >
        {/* Exact Nozzle Aperture (Spray Origin on Right Face) */}
        <span
          ref={nozzleRef}
          aria-hidden="true"
          className="absolute top-2.5 -right-0.5 h-2 w-2 rounded-full bg-[#0B0B0D] ring-1 ring-[#F5F0E8]/60"
        />
      </div>

      {/* Crimped Metallic Collar */}
      <div
        style={{
          background: `linear-gradient(90deg, #7D623A 0%, ${accentColor} 50%, #DFC89F 80%, #6B5330 100%)`,
        }}
        className="h-3.5 w-12 border-x border-t border-[#0B0B0D]/20"
      />
    </div>
  );
}
