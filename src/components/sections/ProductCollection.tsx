"use client";

import React from "react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function ProductCollection() {
  return (
    <section className="flex min-h-dvh w-full items-center bg-[#FFFFFF] py-16 text-[#1D1D1F] md:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div data-slide-reveal className="mb-8 text-center sm:mb-12">
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E6E73] sm:text-xs">
            The Lineup
          </p>
          <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:mt-2 sm:text-5xl">
            Which KOVA is right for you?
          </h2>
        </div>

        {/* Responsive Grid: 2 col mobile, 2 col tablet, 4 col desktop */}
        <div
          data-slide-reveal
          className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4"
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
