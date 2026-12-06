import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Check, Truck } from "lucide-react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { PERFUMES } from "@/data/perfumes";
import { formatINR } from "@/utils/format";
import { useCartStore } from "@/store/useCartStore";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Footer } from "@/components/layout/Footer";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const perfume = PERFUMES.find((p) => p.slug === slug) ?? PERFUMES[0];

  const [selectedImage, setSelectedImage] = useState(perfume.images.bottle);
  const [selectedSize, setSelectedSize] = useState(perfume.sizes[1] ?? perfume.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const pageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCartStore();

  useEffect(() => {
    setSelectedImage(perfume.images.bottle);
    setSelectedSize(perfume.sizes[1] ?? perfume.sizes[0]);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [perfume]);

  useGSAP(
    () => {
      if (!galleryRef.current) return;
      gsap.fromTo(
        galleryRef.current,
        { scale: 0.94, opacity: 0, clipPath: "inset(6% 0% 6% 0%)" },
        {
          scale: 1,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          ease: GSAP_EASE.ui,
        }
      );
    },
    { scope: pageRef, dependencies: [perfume.id] }
  );

  const related = PERFUMES.filter((p) => p.id !== perfume.id).slice(0, 3);

  return (
    <div
      ref={pageRef}
      style={{
        backgroundColor: perfume.theme.bg,
        color: perfume.theme.text,
      }}
      className="min-h-screen pt-24 pb-20 transition-colors duration-500 md:pb-0"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-12 md:py-16">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase opacity-75 transition-opacity hover:opacity-100 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6">
            <div
              ref={galleryRef}
              className="aspect-[4/5] w-full overflow-hidden border border-current/15"
            >
              <img
                src={selectedImage}
                alt={perfume.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 flex gap-3">
              {perfume.images.gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`h-20 w-20 overflow-hidden border transition-opacity cursor-pointer ${
                    selectedImage === imgUrl
                      ? "border-[#C6A675] opacity-100"
                      : "border-current/15 opacity-55 hover:opacity-90"
                  }`}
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

          {/* Right: Info, Notes, Size & Bag */}
          <div className="lg:col-span-6">
            <p
              style={{ color: perfume.theme.accent }}
              className="text-[11px] font-medium tracking-[0.26em] uppercase"
            >
              {perfume.family}
            </p>
            <h1 className="mt-3 text-display-lg font-light">{perfume.name}</h1>
            <p className="mt-3 text-lg font-light opacity-80">
              {perfume.tagline}
            </p>

            <div className="mt-6 flex items-baseline gap-4 border-y border-current/15 py-5">
              <span className="font-mono text-2xl text-[#C6A675]">
                {formatINR(selectedSize.priceInr)}
              </span>
              <span className="text-xs opacity-65">{perfume.concentration}</span>
            </div>

            <p className="mt-6 text-sm leading-relaxed opacity-85">
              {perfume.description}
            </p>

            {/* Size Selector */}
            <div className="mt-8">
              <span className="block text-[11px] tracking-[0.2em] uppercase opacity-65">
                Bottle Size
              </span>
              <div className="mt-3 flex gap-3">
                {perfume.sizes.map((sz) => {
                  const active = selectedSize.ml === sz.ml;
                  return (
                    <button
                      key={sz.ml}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`flex items-center gap-2 border px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                        active
                          ? "border-[#C6A675] bg-[#C6A675] text-[#0B0B0D] font-medium"
                          : "border-current/25 opacity-80 hover:opacity-100"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      {sz.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6 flex items-center justify-between border-b border-current/15 pb-6">
              <span className="text-[11px] tracking-[0.2em] uppercase opacity-65">
                Quantity
              </span>
              <div className="flex items-center border border-current/25">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center cursor-pointer"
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
                  className="flex h-9 w-9 items-center justify-center cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Desktop Add to Bag / Buy Now */}
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton
                variant="gold"
                onClick={() => addItem(perfume, selectedSize, quantity, true)}
              >
                Add to Bag
              </MagneticButton>
              <MagneticButton
                variant={perfume.theme.isLight ? "outline-dark" : "outline-light"}
                onClick={() => {
                  addItem(perfume, selectedSize, quantity, false);
                  navigate("/checkout");
                }}
              >
                Buy Now
              </MagneticButton>
            </div>

            {/* Fragrance Notes Pyramid */}
            <div className="mt-12 space-y-4 border-t border-current/15 pt-8">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#C6A675]">
                Olfactory Pyramid
              </p>
              {(["top", "heart", "base"] as const).map((tier) => (
                <div
                  key={tier}
                  className="flex flex-col justify-between gap-1 border-b border-current/10 pb-3 sm:flex-row"
                >
                  <span className="text-xs font-medium uppercase tracking-wider opacity-70">
                    {perfume.notes[tier].tier}
                  </span>
                  <span className="text-sm">
                    {perfume.notes[tier].ingredients.join(" · ")}
                  </span>
                </div>
              ))}
            </div>

            {/* Usage & Shipping */}
            <div className="mt-8 space-y-3 text-xs leading-relaxed opacity-75">
              <p>
                <strong>Ritual:</strong> {perfume.usage}
              </p>
              <p className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#C6A675]" />
                <span>
                  Complimentary insured delivery. {perfume.demoNote}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Related Perfumes */}
        <div className="mt-24 border-t border-current/15 pt-16">
          <h2 className="text-display-md font-light">Related Creations</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.id}
                to={`/product/${rel.slug}`}
                className="group block border border-current/15 p-4 transition-colors hover:border-[#C6A675]"
              >
                <div className="aspect-[4/4] overflow-hidden">
                  <img
                    src={rel.images.bottle}
                    alt={rel.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-editorial text-xl">{rel.name}</span>
                  <span className="font-mono text-xs text-[#C6A675]">
                    {formatINR(rel.sizes[0].priceInr)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Add-to-Bag Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-[#F5F0E8]/15 bg-[#0B0B0D]/95 px-5 py-3 text-[#F5F0E8] backdrop-blur-md md:hidden">
        <div>
          <p className="font-editorial text-base">{perfume.name}</p>
          <p className="font-mono text-xs text-[#C6A675]">
            {formatINR(selectedSize.priceInr)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => addItem(perfume, selectedSize, quantity, true)}
          className="bg-[#C6A675] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#0B0B0D]"
        >
          Add to Bag
        </button>
      </div>

      <Footer />
    </div>
  );
}
