"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, CheckCircle2, Info } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/Button";

function DemoCheckoutContent({ onClose }: { onClose: () => void }) {
  const { items, subtotal, clearCart } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  const handleConfirmDemo = () => {
    const randomId = `KOVA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(randomId);
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      data-lenis-prevent
      className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 text-[#1D1D1F] shadow-2xl md:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 p-1.5 text-[#111111]/60 transition-colors hover:text-[#111111] cursor-pointer"
        aria-label="Close demo checkout"
      >
        <X className="h-5 w-5 stroke-[1.5]" />
      </button>

      {orderPlaced ? (
        <div className="py-6 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 stroke-[1.3] text-[#B49B72]" />
          <p className="mt-4 font-mono text-[11px] tracking-[0.22em] uppercase text-[#8C8C8C]">
            DEMO REFERENCE · {orderRef}
          </p>
          <h2 className="mt-2 text-3xl font-light tracking-tight text-[#111111]">
            Order Summary Simulated
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#111111]/75">
            Thank you for exploring the KOVA Acoustics interactive prototype. No
            real payment was charged and no order was submitted.
          </p>
          <Button
            variant="primary"
            size="md"
            className="mt-8"
            onClick={onClose}
          >
            Return to Showcase
          </Button>
        </div>
      ) : (
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8C8C8C]">
            DEMO ORDER SUMMARY
          </p>
          <h2 className="mt-2 text-2xl font-light tracking-tight text-[#111111]">
            Review Your Selection
          </h2>

          {/* Clear Demo Notice */}
          <div className="mt-5 flex items-start gap-3 border border-[#B49B72]/40 bg-[#B49B72]/10 p-3.5 text-xs leading-relaxed text-[#111111]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8F764D]" />
            <span>
              <strong>Demonstration Only:</strong> This is a frontend prototype.
              No real payment, shipping, or order processing will occur.
            </span>
          </div>

          {/* Line Items */}
          <ul className="mt-6 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
            {items.map((item) => (
              <li
                key={`${item.product.id}-${item.variant.id}`}
                className="flex items-center justify-between gap-4 py-3.5 text-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.images.main}
                    alt={item.product.name}
                    className="h-12 w-12 object-cover bg-[#E5E5E0]"
                  />
                  <div>
                    <p className="font-medium text-[#111111]">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#8C8C8C]">
                      {item.variant.name} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-sm">
                  {formatINR(item.product.priceInr * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          {/* Totals */}
          <div className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between text-[#111111]/70">
              <span>Insured Delivery</span>
              <span className="font-mono">Complimentary</span>
            </div>
            <div className="flex justify-between border-t border-[#111111]/10 pt-3 text-base font-medium text-[#111111]">
              <span>Estimated Total</span>
              <span className="font-mono">{formatINR(subtotal)}</span>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="mt-7 w-full"
            onClick={handleConfirmDemo}
          >
            Complete Demo Order
          </Button>
        </div>
      )}
    </motion.div>
  );
}

export function DemoCheckout() {
  const { isCheckoutOpen, closeCheckout } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCheckoutOpen) {
        closeCheckout();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCheckoutOpen, closeCheckout]);

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={closeCheckout}
          role="dialog"
          aria-modal="true"
          aria-label="Demo Checkout Summary"
        >
          <DemoCheckoutContent onClose={closeCheckout} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
