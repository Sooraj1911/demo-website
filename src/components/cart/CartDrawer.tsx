import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag, Check } from "lucide-react";
import { gsap, Flip, GSAP_EASE } from "@/utils/gsapConfig";
import { useCartStore } from "@/store/useCartStore";
import { formatINR } from "@/utils/format";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function CartDrawer() {
  const {
    items,
    isOpen,
    toastMessage,
    closeBag,
    updateQuantity,
    removeItem,
    dismissToast,
  } = useCartStore();

  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const navigate = useNavigate();

  const subtotal = items.reduce(
    (sum, item) => sum + item.size.priceInr * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => dismissToast(), 2800);
    return () => window.clearTimeout(t);
  }, [toastMessage, dismissToast]);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.__lenis?.stop();
      gsap.set(backdrop, { display: "flex" });
      gsap
        .timeline()
        .fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3 })
        .fromTo(
          panel,
          { x: "100%" },
          { x: "0%", duration: 0.45, ease: GSAP_EASE.cinematic },
          0
        );
    } else {
      document.body.style.overflow = "";
      window.__lenis?.start();
      gsap
        .timeline({
          onComplete: () => {
            gsap.set(backdrop, { display: "none" });
          },
        })
        .to(panel, { x: "100%", duration: 0.35, ease: GSAP_EASE.cinematic })
        .to(backdrop, { opacity: 0, duration: 0.25 }, 0.1);
    }

    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!flipStateRef.current) return;
    Flip.from(flipStateRef.current, {
      duration: 0.4,
      ease: GSAP_EASE.ui,
      absolute: true,
    });
    flipStateRef.current = null;
  }, [items]);

  const captureFlipAndRun = (fn: () => void) => {
    if (listRef.current) {
      const nodes = listRef.current.querySelectorAll("[data-flip-item]");
      if (nodes.length > 0) {
        flipStateRef.current = Flip.getState(nodes);
      }
    }
    fn();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeBag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeBag]);

  return (
    <>
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 border border-[#C6A675]/45 bg-[#0B0B0D]/95 px-5 py-3.5 text-xs tracking-wide text-[#F5F0E8] shadow-2xl backdrop-blur-md"
        >
          <Check className="h-4 w-4 text-[#C6A675]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div
        ref={backdropRef}
        style={{ display: "none" }}
        onClick={closeBag}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="fixed inset-0 z-50 justify-end bg-black/70 backdrop-blur-xs"
      >
        <aside
          ref={panelRef}
          onClick={(e) => e.stopPropagation()}
          className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#F5F0E8]/12 bg-[#0B0B0D] text-[#F5F0E8]"
        >
          <div className="flex items-center justify-between border-b border-[#F5F0E8]/12 px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium tracking-[0.22em] uppercase">
                Shopping Bag
              </span>
              <span className="font-mono text-xs text-[#C6A675]">
                ({totalCount})
              </span>
            </div>
            <button
              type="button"
              onClick={closeBag}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#9A9389] transition-colors hover:text-[#F5F0E8] cursor-pointer"
              aria-label="Close shopping bag"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-6">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ShoppingBag className="h-10 w-10 stroke-[1.2] text-[#9A9389]" />
                <p className="mt-5 font-editorial text-2xl font-light text-[#F5F0E8]">
                  Your bag is empty.
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#9A9389]">
                  Explore our extraits to discover your signature scent.
                </p>
                <MagneticButton
                  variant="outline-light"
                  className="mt-7"
                  onClick={closeBag}
                >
                  Continue Shopping
                </MagneticButton>
              </div>
            ) : (
              <ul ref={listRef} className="divide-y divide-[#F5F0E8]/10">
                {items.map((item) => (
                  <li
                    key={`${item.perfume.id}-${item.size.ml}`}
                    data-flip-item
                    className="flex gap-4 py-5"
                  >
                    <div className="h-24 w-20 shrink-0 overflow-hidden border border-[#F5F0E8]/10 bg-[#171719]">
                      <img
                        src={item.perfume.images.bottle}
                        alt={item.perfume.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-lg font-normal text-[#F5F0E8]">
                            {item.perfume.name}
                          </h3>
                          <p className="text-[11px] tracking-wider uppercase text-[#9A9389]">
                            {item.size.label}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            captureFlipAndRun(() =>
                              removeItem(item.perfume.id, item.size.ml)
                            )
                          }
                          className="text-[#9A9389] transition-colors hover:text-[#F5F0E8] cursor-pointer"
                          aria-label={`Remove ${item.perfume.name}`}
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.5]" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center border border-[#F5F0E8]/15">
                          <button
                            type="button"
                            onClick={() =>
                              captureFlipAndRun(() =>
                                updateQuantity(
                                  item.perfume.id,
                                  item.size.ml,
                                  item.quantity - 1
                                )
                              )
                            }
                            className="flex h-7 w-7 items-center justify-center text-[#F5F0E8] hover:bg-[#F5F0E8]/10 cursor-pointer"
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
                              captureFlipAndRun(() =>
                                updateQuantity(
                                  item.perfume.id,
                                  item.size.ml,
                                  item.quantity + 1
                                )
                              )
                            }
                            className="flex h-7 w-7 items-center justify-center text-[#F5F0E8] hover:bg-[#F5F0E8]/10 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm text-[#C6A675]">
                          {formatINR(item.size.priceInr * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-[#F5F0E8]/12 bg-[#171719] px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.2em] uppercase text-[#9A9389]">
                  Subtotal
                </span>
                <span className="font-mono text-lg text-[#F5F0E8]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[#9A9389]">
                Demo storefront only. No live payments processed.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <MagneticButton
                  variant="gold"
                  className="w-full"
                  onClick={() => {
                    closeBag();
                    navigate("/checkout");
                  }}
                >
                  Proceed to Checkout
                </MagneticButton>
                <button
                  type="button"
                  onClick={closeBag}
                  className="py-2 text-[11px] tracking-[0.2em] uppercase text-[#9A9389] transition-colors hover:text-[#F5F0E8] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
