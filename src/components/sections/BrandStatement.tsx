"use client";

import React from "react";
import { BRAND_CONFIG } from "@/data/brand";

export function BrandStatement() {
  return (
    <section className="relative flex min-h-[65dvh] w-full items-center overflow-hidden bg-[#F5F5F7] py-24 text-[#1D1D1F] md:py-32">
      {/* Subtle Light-Key Studio Backdrop */}
      <img
        src={BRAND_CONFIG.statement.backgroundImage}
        alt="KOVA acoustic listening studio"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.1]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-[#F5F5F7]/65 to-[#F5F5F7]" />

      {/* Centered Apple Manifesto */}
      <div className="relative z-10 mx-auto w-full max-w-[980px] px-6 text-center">
        <p
          data-slide-reveal
          className="text-xs font-semibold tracking-[0.14em] uppercase text-[#6E6E73]"
        >
          {BRAND_CONFIG.statement.eyebrow}
        </p>

        <h2
          data-slide-reveal
          className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#1D1D1F] sm:text-6xl lg:text-7xl"
        >
          {BRAND_CONFIG.statement.headline}
        </h2>

        <p
          data-slide-reveal
          className="mx-auto mt-6 max-w-2xl text-base font-normal leading-relaxed text-[#6E6E73] md:text-xl"
        >
          {BRAND_CONFIG.statement.description}
        </p>
      </div>
    </section>
  );
}
