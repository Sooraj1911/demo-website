"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { FLAGSHIP_PRODUCT } from "@/data/products";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Product3DViewer } from "@/components/animations/Product3DViewer";
import { scrollToSection } from "@/components/animations/SmoothScroll";

export function FeaturedProduct() {
  const { buyNow, openQuickView } = useStore();

  return (
    <section className="relative flex min-h-dvh w-full items-center bg-[#F5F5F7] py-16 text-[#1D1D1F] md:py-20">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-6 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14">
        {/* Left on Desktop, Below 3D on Mobile: Apple Keynote Typography */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <p
            data-slide-reveal
            className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B49B72] sm:text-xs"
          >
            New · Flagship
          </p>
          <h2
            data-slide-reveal
            className="mt-1.5 text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:mt-2 sm:text-6xl lg:text-7xl"
          >
            {FLAGSHIP_PRODUCT.name}
          </h2>
          <p
            data-slide-reveal
            className="mt-2.5 text-base font-medium tracking-[-0.015em] text-[#1D1D1F] sm:mt-4 sm:text-xl"
          >
            {FLAGSHIP_PRODUCT.tagline}
          </p>
          <p
            data-slide-reveal
            className="mt-2.5 max-w-md text-sm leading-relaxed text-[#6E6E73] sm:mt-4 sm:text-base"
          >
            {FLAGSHIP_PRODUCT.description}
          </p>

          <p
            data-slide-reveal
            className="mt-4 text-sm font-medium text-[#1D1D1F] sm:mt-6 sm:text-base"
          >
            From {formatINR(FLAGSHIP_PRODUCT.priceInr)}
          </p>

          <div
            data-slide-reveal
            className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4"
          >
            <MagneticButton>
              <Button
                variant="secondary"
                size="md"
                onClick={() => buyNow(FLAGSHIP_PRODUCT)}
              >
                Buy Now
              </Button>
            </MagneticButton>
            <Button
              variant="outline-dark"
              size="md"
              onClick={() => scrollToSection("#storytelling")}
            >
              Explore 3D
            </Button>
            <button
              type="button"
              onClick={() => openQuickView(FLAGSHIP_PRODUCT)}
              className="inline-flex items-center gap-0.5 text-xs font-medium text-[#0071E3] hover:underline sm:text-sm cursor-pointer"
            >
              Tech Specs
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right on Desktop, Top on Mobile: Transparent Floating 3D Stage */}
        <div data-slide-reveal className="order-1 lg:order-2 lg:col-span-7">
          <Product3DViewer
            productId={FLAGSHIP_PRODUCT.id}
            finishHex={FLAGSHIP_PRODUCT.variants[0].colorHex}
            cameraPreset="three-quarter"
            alt={FLAGSHIP_PRODUCT.name}
            className="mx-auto aspect-[5/4] max-h-[34vh] w-full bg-transparent sm:aspect-[4/3] sm:max-h-none"
          />
        </div>
      </div>
    </section>
  );
}
