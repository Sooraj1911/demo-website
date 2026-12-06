"use client";

import React, { useState } from "react";
import { DETAIL_SHOWCASE_BLOCKS } from "@/data/products";
import { Product3DViewer } from "@/components/animations/Product3DViewer";

export function ProductDetails() {
  const [activeBlock, setActiveBlock] = useState(0);
  const block = DETAIL_SHOWCASE_BLOCKS[activeBlock];

  return (
    <section className="flex min-h-dvh w-full items-center bg-[#F5F5F7] py-16 text-[#1D1D1F] md:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6">
        {/* Top Apple Segmented Switcher */}
        <div
          data-slide-reveal
          className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-10"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E6E73] sm:text-xs">
              Craft & Architecture
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl">
              Precision you can feel.
            </h2>
          </div>

          <div className="inline-flex max-w-full overflow-x-auto rounded-full bg-white p-1 apple-shadow">
            {DETAIL_SHOWCASE_BLOCKS.map((item, idx) => (
              <button
                key={item.eyebrow}
                type="button"
                onClick={() => setActiveBlock(idx)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-all cursor-pointer sm:px-4 sm:text-xs ${
                  activeBlock === idx
                    ? "bg-[#1D1D1F] text-white"
                    : "text-[#6E6E73] hover:text-[#1D1D1F]"
                }`}
              >
                {item.eyebrow}
              </button>
            ))}
          </div>
        </div>

        {/* Split Apple Bento View */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
          <div data-slide-reveal className="lg:col-span-7">
            <Product3DViewer
              productId="kova-one"
              finishHex={activeBlock === 0 ? "#18181A" : "#B49B72"}
              cameraPreset={activeBlock === 0 ? "top-detail" : "profile"}
              alt={block.title}
              className="mx-auto aspect-[5/4] max-h-[30vh] w-full bg-transparent sm:aspect-[16/11] sm:max-h-none"
            />
          </div>

          <div className="rounded-3xl bg-white p-6 apple-shadow lg:col-span-5 sm:p-8 md:p-10">
            <p
              data-slide-reveal
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0071E3] sm:text-xs"
            >
              0{activeBlock + 1} · {block.eyebrow}
            </p>
            <h3
              data-slide-reveal
              className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:mt-3 sm:text-3xl"
            >
              {block.title}
            </h3>
            <p
              data-slide-reveal
              className="mt-3 text-sm leading-relaxed text-[#6E6E73] sm:mt-4 sm:text-base"
            >
              {block.description}
            </p>

            <dl
              data-slide-reveal
              className="mt-5 divide-y divide-[#1D1D1F]/8 border-t border-[#1D1D1F]/8 sm:mt-8"
            >
              {block.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between py-2.5 text-xs sm:py-3.5 sm:text-sm"
                >
                  <dt className="text-[#6E6E73]">{spec.label}</dt>
                  <dd className="font-medium text-[#1D1D1F]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
