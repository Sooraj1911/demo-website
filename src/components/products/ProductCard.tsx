"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { Product } from "@/types";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { openQuickView, buyNow } = useStore();

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-[#F5F5F7] p-3.5 transition-all duration-300 sm:rounded-3xl sm:p-6 md:hover:-translate-y-1 md:hover:shadow-xl">
      <div>
        {/* Product Image Container */}
        <div
          onClick={() => openQuickView(product)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openQuickView(product);
            }
          }}
          aria-label={`View details for ${product.name}`}
          className="relative aspect-square w-full overflow-hidden rounded-xl bg-white cursor-pointer sm:rounded-2xl"
        >
          <img
            src={product.images.main}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-105"
          />
          {product.images.secondary && (
            <img
              src={product.images.secondary}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 ease-out md:group-hover:opacity-100"
            />
          )}

          {product.isFlagship && (
            <span className="absolute top-2 left-2 rounded-full bg-[#1D1D1F]/85 px-2 py-0.5 text-[9px] font-medium tracking-wider uppercase text-white backdrop-blur-md sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[10px]">
              Flagship
            </span>
          )}
        </div>

        {/* Finish Swatch Dots (Apple Store style) */}
        <div className="mt-3 flex items-center gap-1.5 sm:mt-4">
          {product.variants.map((v) => (
            <span
              key={v.id}
              title={v.name}
              className="h-2.5 w-2.5 rounded-full border border-black/15 sm:h-3 sm:w-3"
              style={{ backgroundColor: v.colorHex }}
            />
          ))}
        </div>

        {/* Product Info */}
        <div className="mt-2 sm:mt-3">
          <h3 className="text-base font-semibold tracking-tight text-[#1D1D1F] sm:text-xl">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6E6E73] sm:mt-1.5 sm:text-sm">
            {product.shortDescription}
          </p>
          <p className="mt-2 text-xs font-medium text-[#1D1D1F] sm:mt-3 sm:text-sm">
            {formatINR(product.priceInr)}
          </p>
        </div>
      </div>

      {/* Apple Pill Actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1 sm:mt-6 sm:pt-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => buyNow(product)}
        >
          Buy
        </Button>
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#0071E3] hover:underline active:scale-[0.97] sm:text-xs cursor-pointer"
        >
          Learn more
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
