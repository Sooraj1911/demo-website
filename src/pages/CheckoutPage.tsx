import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Info, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatINR } from "@/utils/format";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [placedRef, setPlacedRef] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.size.priceInr * item.quantity,
    0
  );
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = 0;
  const total = Math.max(0, subtotal - discount + shipping);

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountCode.trim().toUpperCase() === "KOVA10") {
      setDiscountApplied(true);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPlacedRef(`KOVA-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
  };

  if (placedRef) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0D] px-6 py-32 text-center text-[#F5F0E8]">
        <div className="max-w-md border border-[#C6A675]/35 bg-[#171719] p-10">
          <CheckCircle2 className="mx-auto h-12 w-12 stroke-[1.3] text-[#C6A675]" />
          <p className="mt-5 font-mono text-xs tracking-[0.22em] uppercase text-[#C6A675]">
            DEMO ORDER · {placedRef}
          </p>
          <h1 className="mt-3 text-display-md font-light">
            Reservation Simulated
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#9A9389]">
            Thank you for experiencing Maison KOVA. This is a frontend
            demonstration—no real payment was charged.
          </p>
          <Link to="/" className="mt-8 inline-block">
            <MagneticButton variant="gold">Return to Maison</MagneticButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] pt-28 pb-20 text-[#F5F0E8]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#9A9389] hover:text-[#F5F0E8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Storefront</span>
        </Link>

        <h1 className="text-display-md font-light">Demo Checkout</h1>

        <div className="mt-4 flex items-start gap-3 border border-[#C6A675]/35 bg-[#171719] p-4 text-xs text-[#E2D5C3]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A675]" />
          <span>
            <strong>Demonstration Mode:</strong> Do not enter real card details.
            Use code <code className="text-[#C6A675]">KOVA10</code> for a 10%
            demo privilege.
          </span>
        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left: Customer & Delivery */}
          <div className="space-y-8 lg:col-span-7">
            <div className="border border-[#F5F0E8]/12 bg-[#171719] p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A675]">
                01 · Client Information
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="client-name" className="mb-1.5 block text-xs text-[#E2D5C3]">
                    Full Name
                  </label>
                  <input
                    id="client-name"
                    required
                    type="text"
                    placeholder="Full Name"
                    className="w-full border border-[#F5F0E8]/25 bg-[#0B0B0D] px-4 py-3 text-base text-[#F5F0E8] placeholder:text-[#9A9389] focus:border-[#C6A675] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="client-email" className="mb-1.5 block text-xs text-[#E2D5C3]">
                    Email Address
                  </label>
                  <input
                    id="client-email"
                    required
                    type="email"
                    placeholder="Email Address"
                    className="w-full border border-[#F5F0E8]/25 bg-[#0B0B0D] px-4 py-3 text-base text-[#F5F0E8] placeholder:text-[#9A9389] focus:border-[#C6A675] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="border border-[#F5F0E8]/12 bg-[#171719] p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A675]">
                02 · Delivery Address
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="street-address" className="mb-1.5 block text-xs text-[#E2D5C3]">
                    Street Address
                  </label>
                  <input
                    id="street-address"
                    required
                    type="text"
                    placeholder="Street Address"
                    className="w-full border border-[#F5F0E8]/25 bg-[#0B0B0D] px-4 py-3 text-base text-[#F5F0E8] placeholder:text-[#9A9389] focus:border-[#C6A675] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="city" className="mb-1.5 block text-xs text-[#E2D5C3]">
                    City
                  </label>
                  <input
                    id="city"
                    required
                    type="text"
                    placeholder="City"
                    className="w-full border border-[#F5F0E8]/25 bg-[#0B0B0D] px-4 py-3 text-base text-[#F5F0E8] placeholder:text-[#9A9389] focus:border-[#C6A675] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="postal-code" className="mb-1.5 block text-xs text-[#E2D5C3]">
                    Postal Code
                  </label>
                  <input
                    id="postal-code"
                    required
                    type="text"
                    placeholder="Postal Code"
                    className="w-full border border-[#F5F0E8]/25 bg-[#0B0B0D] px-4 py-3 text-base text-[#F5F0E8] placeholder:text-[#9A9389] focus:border-[#C6A675] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="border border-[#F5F0E8]/12 bg-[#171719] p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A675]">
                03 · Mock Payment Method
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { id: "upi", label: "UPI (Demo)" },
                  { id: "card", label: "Card (Demo)" },
                  { id: "cod", label: "Concierge COD" },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`border py-3 text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                      paymentMethod === pm.id
                        ? "border-[#C6A675] bg-[#C6A675] text-[#0B0B0D] font-medium"
                        : "border-[#F5F0E8]/20 text-[#F5F0E8]"
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="border border-[#F5F0E8]/12 bg-[#171719] p-6 md:p-8">
              <h2 className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A675]">
                Order Summary
              </h2>

              {items.length === 0 ? (
                <p className="mt-6 text-sm text-[#9A9389]">
                  Your bag is currently empty.
                </p>
              ) : (
                <ul className="mt-6 divide-y divide-[#F5F0E8]/10">
                  {items.map((item) => (
                    <li
                      key={`${item.perfume.id}-${item.size.ml}`}
                      className="flex items-center justify-between py-4 text-sm"
                    >
                      <div>
                        <p className="font-editorial text-lg">
                          {item.perfume.name}
                        </p>
                        <p className="text-xs text-[#9A9389]">
                          {item.size.label} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono text-[#C6A675]">
                        {formatINR(item.size.priceInr * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Discount Code */}
              <div className="mt-6 flex gap-2 border-t border-[#F5F0E8]/10 pt-5">
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="Privilege code (KOVA10)"
                  className="w-full border border-[#F5F0E8]/20 bg-[#0B0B0D] px-3 py-2.5 text-xs text-[#F5F0E8] focus:border-[#C6A675] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyDiscount}
                  className="border border-[#C6A675] px-4 text-[11px] tracking-[0.16em] uppercase text-[#C6A675] hover:bg-[#C6A675] hover:text-[#0B0B0D] cursor-pointer"
                >
                  Apply
                </button>
              </div>

              <div className="mt-6 space-y-2 border-t border-[#F5F0E8]/10 pt-5 text-xs">
                <div className="flex justify-between text-[#9A9389]">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatINR(subtotal)}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-[#C6A675]">
                    <span>Privilege (KOVA10)</span>
                    <span className="font-mono">-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#9A9389]">
                  <span>Insured Shipping</span>
                  <span className="font-mono">Complimentary</span>
                </div>
                <div className="flex justify-between border-t border-[#F5F0E8]/10 pt-3 text-base font-medium text-[#F5F0E8]">
                  <span>Total</span>
                  <span className="font-mono text-[#C6A675]">
                    {formatINR(total)}
                  </span>
                </div>
              </div>

              <MagneticButton
                type="submit"
                variant="gold"
                disabled={items.length === 0}
                className="mt-7 w-full"
              >
                Place Demo Order
              </MagneticButton>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
