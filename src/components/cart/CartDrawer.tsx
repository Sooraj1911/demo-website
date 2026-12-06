"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { scrollToSection } from "@/components/animations/SmoothScroll";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isCartOpen,
    closeCart,
    openCheckout,
    updateQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
          onClick={closeCart}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#111111]/10 bg-[#F5F5F3] text-[#111111]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#111111]/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium tracking-[0.16em] uppercase">
                  Shopping Bag
                </span>
                <span className="font-mono text-xs text-[#9F865D]">
                  ({totalItems})
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="p-1.5 text-[#111111]/70 transition-colors hover:text-[#111111] cursor-pointer"
                aria-label="Close shopping bag"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Cart Items or Empty State */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 stroke-[1.2] text-[#111111]/30" />
                  <p className="mt-5 text-lg font-light text-[#111111]">
                    Your bag is empty.
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6E6E6A]">
                    Explore our precision acoustic instruments to begin your
                    listening setup.
                  </p>
                  <Button
                    variant="outline-dark"
                    size="md"
                    className="mt-7"
                    onClick={() => {
                      closeCart();
                      scrollToSection("#collection");
                    }}
                  >
                    Explore Collection
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-[#111111]/10">
                  {items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.variant.id}`}
                      className="flex gap-4 py-5"
                    >
                      <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#EAEAE5]">
                        <img
                          src={item.product.images.main}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-sm font-medium text-[#111111]">
                              {item.product.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#6E6E6A]">
                              {item.variant.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id, item.variant.id)
                            }
                            className="text-[#111111]/45 transition-colors hover:text-[#111111] cursor-pointer"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash2 className="h-4 w-4 stroke-[1.5]" />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center border border-[#111111]/15 bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.variant.id,
                                  item.quantity - 1
                                )
                              }
                              className="flex h-7 w-7 items-center justify-center text-[#111111]/80 hover:bg-[#111111]/5 cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center font-mono text-xs">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.variant.id,
                                  item.quantity + 1
                                )
                              }
                              className="flex h-7 w-7 items-center justify-center text-[#111111]/80 hover:bg-[#111111]/5 cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-mono text-sm text-[#111111]">
                            {formatINR(item.product.priceInr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer / Checkout Trigger */}
            {items.length > 0 && (
              <div className="border-t border-[#111111]/10 bg-white px-6 py-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#6E6E6A]">
                    Subtotal
                  </span>
                  <span className="font-mono text-lg text-[#111111]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#6E6E6A]">
                  Complimentary insured shipping across India. Demo prototype
                  only.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  className="mt-5 w-full"
                  onClick={openCheckout}
                >
                  Proceed to Demo Checkout
                </Button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
