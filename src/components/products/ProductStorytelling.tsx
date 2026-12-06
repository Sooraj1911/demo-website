import React, { useRef, useState } from "react";
import { Minus, Plus, Check } from "lucide-react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { SIGNATURE_PERFUME } from "@/data/perfumes";
import { formatINR } from "@/utils/format";
import { useCartStore } from "@/store/useCartStore";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { useNavigate } from "react-router-dom";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const CHAPTERS = [
  {
    num: "01",
    eyebrow: "CHAPTER I · THE LAUNCH",
    title: SIGNATURE_PERFUME.name,
    body: SIGNATURE_PERFUME.tagline,
    detail: "Optically pure smoked flint glass engineered to diffuse midnight light.",
  },
  {
    num: "02",
    eyebrow: "CHAPTER II · CRAFTSMANSHIP",
    title: "Weighted Brass & Flint Glass",
    body: SIGNATURE_PERFUME.craftsmanship,
    detail: "Magnetic collar · 18-micron French atomizer · Hand-polished crystal base",
  },
  {
    num: "03",
    eyebrow: "CHAPTER III · PERSONALITY",
    title: SIGNATURE_PERFUME.family,
    body: `Concentration: ${SIGNATURE_PERFUME.concentration}. Occasion: ${SIGNATURE_PERFUME.occasion}`,
    detail: `${SIGNATURE_PERFUME.notes.top.ingredients[0]} · ${SIGNATURE_PERFUME.notes.heart.ingredients[2]} · ${SIGNATURE_PERFUME.notes.base.ingredients[0]}`,
  },
  {
    num: "04",
    eyebrow: "CHAPTER IV · THE EXPERIENCE",
    title: "A Slow-Burning Trail",
    body: SIGNATURE_PERFUME.description,
    detail: SIGNATURE_PERFUME.usage,
  },
];

export function ProductStorytelling() {
  const sectionRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);

  const [selectedSize, setSelectedSize] = useState(
    SIGNATURE_PERFUME.sizes[1]
  );
  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCartStore();
  const navigate = useNavigate();
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        chapterRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { opacity: 0.35, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: GSAP_EASE.ui,
              scrollTrigger: {
                trigger: el,
                start: "top 62%",
                end: "bottom 38%",
                onEnter: () => setActiveChapter(idx),
                onEnterBack: () => setActiveChapter(idx),
              },
            }
          );
        });

        // Subtle scrub zoom & lighting shift on sticky bottle
        gsap.fromTo(
          bottleRef.current,
          { scale: 0.94 },
          {
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="signature-product"
      ref={sectionRef}
      className="relative bg-[#171719] py-24 text-[#F5F0E8] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Bottle Showcase */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <div
                ref={bottleRef}
                data-cursor="media"
                className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border border-[#F5F0E8]/12 bg-[#0B0B0D]"
              >
                <img
                  src={
                    activeChapter === 1
                      ? "/assets/products/noir-absolu-detail.jpg"
                      : activeChapter === 3
                      ? "/assets/brand/hero-poster.jpg"
                      : SIGNATURE_PERFUME.images.bottle
                  }
                  alt={SIGNATURE_PERFUME.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-opacity duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />

                {/* Animated Craftsmanship Callout Badge */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-[#F5F0E8]/15 pt-3 text-[11px] tracking-[0.2em] uppercase">
                  <span className="text-[#C6A675]">
                    Chapter 0{activeChapter + 1} / 05
                  </span>
                  <span className="text-[#E2D5C3]">
                    {SIGNATURE_PERFUME.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling 5 Chapters + Purchase Presentation */}
          <div className="flex flex-col gap-16 lg:col-span-6 lg:gap-24">
            {CHAPTERS.map((chap, idx) => (
              <div
                key={chap.num}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                className="border-l border-[#C6A675]/30 pl-6 md:pl-8"
              >
                <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A675]">
                  {chap.eyebrow}
                </p>
                <h3 className="mt-3 text-display-md font-light text-[#F5F0E8]">
                  {chap.title}
                </h3>
                <p className="mt-4 text-base font-light leading-relaxed text-[#E2D5C3]/85">
                  {chap.body}
                </p>
                <p className="mt-4 font-mono text-xs tracking-wider text-[#9A9389]">
                  {chap.detail}
                </p>
              </div>
            ))}

            {/* Chapter 5: Purchase Presentation */}
            <div
              ref={(el) => {
                chapterRefs.current[4] = el;
              }}
              className="border border-[#C6A675]/35 bg-[#0B0B0D] p-8 md:p-10"
            >
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A675]">
                CHAPTER V · ACQUIRE THE EXTRAIT
              </p>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="text-display-md font-light text-[#F5F0E8]">
                  {SIGNATURE_PERFUME.name}
                </h3>
                <span className="font-mono text-2xl text-[#C6A675]">
                  {formatINR(selectedSize.priceInr)}
                </span>
              </div>

              <p className="mt-2 text-xs text-[#9A9389]">
                {SIGNATURE_PERFUME.demoNote}
              </p>

              {/* Size Selector */}
              <div className="mt-7">
                <span className="block text-[11px] tracking-[0.2em] uppercase text-[#9A9389]">
                  Select Size
                </span>
                <div className="mt-3 flex gap-3">
                  {SIGNATURE_PERFUME.sizes.map((size) => {
                    const active = selectedSize.ml === size.ml;
                    return (
                      <button
                        key={size.ml}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`flex items-center gap-2 border px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                          active
                            ? "border-[#C6A675] bg-[#C6A675] text-[#0B0B0D] font-medium"
                            : "border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#C6A675]"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                        {size.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-6 flex items-center justify-between border-y border-[#F5F0E8]/10 py-4">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#9A9389]">
                  Quantity
                </span>
                <div className="flex items-center border border-[#F5F0E8]/20">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-11 w-11 items-center justify-center text-[#F5F0E8] hover:bg-[#F5F0E8]/10 cursor-pointer"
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
                    className="flex h-11 w-11 items-center justify-center text-[#F5F0E8] hover:bg-[#F5F0E8]/10 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Purchase Buttons */}
              <div className="mt-7 flex flex-wrap gap-4">
                <MagneticButton
                  variant="gold"
                  onClick={() =>
                    addItem(SIGNATURE_PERFUME, selectedSize, quantity, true)
                  }
                >
                  Add to Bag
                </MagneticButton>
                <MagneticButton
                  variant="outline-light"
                  onClick={() => {
                    addItem(SIGNATURE_PERFUME, selectedSize, quantity, false);
                    navigate("/checkout");
                  }}
                >
                  Buy Now
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
