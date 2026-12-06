import React, { useRef, useState } from "react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { SIGNATURE_PERFUME } from "@/data/perfumes";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type NoteTierKey = "top" | "heart" | "base";

const TIER_KEYS: { key: NoteTierKey; label: string }[] = [
  { key: "top", label: "01 · Top Notes" },
  { key: "heart", label: "02 · Heart Notes" },
  { key: "base", label: "03 · Base Notes" },
];

export function FragranceNotes() {
  const [activeTier, setActiveTier] = useState<NoteTierKey>("top");
  const contentRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const note = SIGNATURE_PERFUME.notes[activeTier];
  const isLightBg = activeTier === "top";
  const accentTextClass = isLightBg ? "text-[#7A4A28]" : "text-[#C6A675]";

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: GSAP_EASE.ui,
          }
        );
      }
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { clipPath: "inset(8% 0% 8% 0%)", scale: 1.05, opacity: 0.5 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: GSAP_EASE.ui,
          }
        );
      }
    },
    { dependencies: [activeTier, prefersReducedMotion] }
  );

  return (
    <section
      style={{
        backgroundColor: note.atmosphereBg,
        color: note.atmosphereText,
      }}
      className="relative py-24 transition-colors duration-700 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header & Interactive Tabs */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-current/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className={`text-[11px] font-medium tracking-[0.28em] uppercase ${accentTextClass}`}>
              OLFACTORY PYRAMID · {SIGNATURE_PERFUME.name}
            </p>
            <h2 className="mt-3 text-display-md font-light">
              Three movements in time.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Fragrance note stages"
            className="flex flex-wrap gap-2"
          >
            {TIER_KEYS.map(({ key, label }) => {
              const isActive = activeTier === key;
              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTier(key)}
                  className={`min-h-[44px] border px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-all cursor-pointer ${
                    isActive
                      ? "border-[#C6A675] bg-[#C6A675] text-[#0B0B0D]"
                      : "border-current/25 opacity-85 hover:opacity-100"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Stage: Ingredient Photography & Notes Breakdown */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div
              ref={imgRef}
              data-cursor="media"
              className="aspect-[16/11] w-full overflow-hidden border border-current/10"
            >
              <img
                src={note.image}
                alt={note.tier}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div ref={contentRef} className="lg:col-span-6">
            <p className={`text-[11px] font-medium tracking-[0.26em] uppercase ${accentTextClass}`}>
              {note.tier}
            </p>
            <h3 className="mt-3 text-display-md font-light">{note.subtitle}</h3>
            <p className="mt-5 max-w-lg text-base font-light leading-relaxed opacity-90 md:text-lg">
              {note.description}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-4 border-t border-current/15 pt-8 sm:grid-cols-3">
              {note.ingredients.map((ing, idx) => (
                <div key={ing} className="border border-current/20 p-4">
                  <span className={`block font-mono text-[10px] tracking-[0.2em] ${accentTextClass}`}>
                    0{idx + 1}
                  </span>
                  <span className="mt-2 block text-sm font-medium tracking-wide">
                    {ing}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
