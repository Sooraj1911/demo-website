"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Plus, Minus, Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Product3DViewer } from "@/components/animations/Product3DViewer";
import { Product, ProductVariant } from "@/types";

function QuickViewContent({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}: {
  product: Product;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number
  ) => void;
  onBuyNow: (
    product: Product,
    variant: ProductVariant,
    quantity: number
  ) => void;
}) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0]
  );
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");
  const [activeImage, setActiveImage] = useState<string>(product.images.main);
  const [quantity, setQuantity] = useState(1);

  const gallery = [
    product.images.main,
    product.images.secondary,
    product.images.detail,
  ].filter((img): img is string => Boolean(img));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      data-lenis-prevent
      className="relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-3xl bg-white text-[#1D1D1F] shadow-2xl md:grid-cols-12"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F] hover:text-white cursor-pointer"
        aria-label="Close product details"
      >
        <X className="h-4 w-4 stroke-[1.75]" />
      </button>

      {/* Left: Interactive 3D Stage & Photo Gallery */}
      <div className="flex flex-col justify-between bg-[#EAEAE5] p-6 md:col-span-6 md:p-8">
        {viewMode === "3d" ? (
          <Product3DViewer
            productId={product.id}
            finishHex={selectedVariant.colorHex}
            cameraPreset="three-quarter"
            alt={product.name}
            className="aspect-square w-full bg-transparent"
          />
        ) : (
          <div className="aspect-square w-full overflow-hidden bg-[#E2E2DC]">
            <img
              src={activeImage}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setViewMode("3d")}
            className={`h-16 px-4 border font-mono text-[10px] tracking-[0.18em] uppercase transition-all cursor-pointer ${
              viewMode === "3d"
                ? "border-[#111111] bg-[#111111] text-white"
                : "border-[#111111]/20 bg-[#F5F5F3] text-[#111111]/75 hover:border-[#111111]"
            }`}
          >
            3D View
          </button>

          {gallery.map((imgUrl, idx) => (
            <button
              key={`${imgUrl}-${idx}`}
              type="button"
              onClick={() => {
                setViewMode("photo");
                setActiveImage(imgUrl);
              }}
              className={`h-16 w-16 overflow-hidden border transition-all cursor-pointer ${
                viewMode === "photo" && activeImage === imgUrl
                  ? "border-[#111111] opacity-100"
                  : "border-transparent opacity-55 hover:opacity-90"
              }`}
              aria-label={`View image ${idx + 1}`}
            >
              <img
                src={imgUrl}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Right: Product Info & Actions */}
      <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-10">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8C8C8C]">
            {product.category}
          </p>
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h2 className="text-3xl font-light tracking-tight text-[#111111]">
              {product.name}
            </h2>
            <span className="font-mono text-lg font-medium text-[#111111]">
              {formatINR(product.priceInr)}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#111111]/75">
            {product.description}
          </p>

          {/* Key Features */}
          <ul className="mt-6 space-y-2 border-t border-[#111111]/10 pt-5">
            {product.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#111111]/80"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B49B72]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {/* Variant Selection */}
          {product.variants.length > 0 && (
            <div className="mt-6 border-t border-[#111111]/10 pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-[0.18em] text-[#8C8C8C]">
                  Finish
                </span>
                <span className="font-medium text-[#111111]">
                  {selectedVariant.name}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                {product.variants.map((variant) => {
                  const isSelected = selectedVariant.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      aria-label={`Select finish ${variant.name}`}
                      className={`h-8 w-8 rounded-full border p-0.5 transition-transform cursor-pointer ${
                        isSelected
                          ? "scale-110 border-[#111111]"
                          : "border-[#111111]/20 hover:scale-105"
                      }`}
                    >
                      <span
                        className="block h-full w-full rounded-full"
                        style={{ backgroundColor: variant.colorHex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mt-6 flex items-center justify-between border-t border-[#111111]/10 pt-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8C8C8C]">
              Quantity
            </span>
            <div className="flex items-center border border-[#111111]/20">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center text-[#111111] transition-colors hover:bg-[#111111]/5 cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center font-mono text-xs">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-9 w-9 items-center justify-center text-[#111111] transition-colors hover:bg-[#111111]/5 cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Button
            variant="outline-dark"
            size="md"
            onClick={() => onAddToCart(product, selectedVariant, quantity)}
          >
            Add to Bag
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => onBuyNow(product, selectedVariant, quantity)}
          >
            Buy Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductQuickView() {
  const { quickViewProduct, closeQuickView, addToCart, buyNow } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && quickViewProduct) {
        closeQuickView();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
          onClick={closeQuickView}
          role="dialog"
          aria-modal="true"
          aria-label={`${quickViewProduct.name} quick view`}
        >
          <QuickViewContent
            key={quickViewProduct.id}
            product={quickViewProduct}
            onClose={closeQuickView}
            onAddToCart={(prod, variant, qty) =>
              addToCart(prod, variant, qty, true)
            }
            onBuyNow={(prod, variant, qty) => buyNow(prod, variant, qty)}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
