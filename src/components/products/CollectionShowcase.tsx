import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { COLLECTION_PERFUMES } from "@/data/perfumes";
import { formatINR } from "@/utils/format";
import { useCartStore } from "@/store/useCartStore";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { RevealImage } from "@/components/animations/RevealImage";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function CollectionShowcase() {
  const { addItem } = useCartStore();

  return (
    <section id="collection" className="bg-[#0B0B0D] text-[#F5F0E8]">
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-6 pt-24 pb-16 md:px-12 md:pt-32">
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A675]">
          THE COLLECTION
        </p>
        <AnimatedText
          as="h2"
          splitBy="words"
          className="mt-4 text-display-lg font-light text-[#F5F0E8]"
        >
          Four distinct signatures.
        </AnimatedText>
      </div>

      {/* Spacious Alternating Editorial Sections per Perfume */}
      <div className="flex flex-col">
        {COLLECTION_PERFUMES.map((perfume, idx) => {
          const isEven = idx % 2 === 0;
          const isLight = Boolean(perfume.theme.isLight);
          const lowestPrice = perfume.sizes[0].priceInr;

          return (
            <article
              key={perfume.id}
              style={{
                backgroundColor: perfume.theme.bg,
                color: perfume.theme.text,
              }}
              className="group relative border-t border-current/10 py-20 md:py-28"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
                {/* Bottle Image with Mask Reveal & Hover Spotlight */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Link
                    to={`/product/${perfume.slug}`}
                    className="relative block overflow-hidden border border-current/10"
                  >
                    <RevealImage
                      src={perfume.images.bottle}
                      alt={perfume.name}
                      parallax
                      className="aspect-[4/4] w-full"
                      imgClassName="transition-transform duration-700 ease-out md:group-hover:scale-105"
                    />
                  </Link>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <p
                    style={{ color: perfume.theme.accent }}
                    className="text-[11px] font-medium tracking-[0.26em] uppercase"
                  >
                    0{idx + 2} · {perfume.family}
                  </p>

                  <h3 className="mt-4 text-display-lg font-light">
                    {perfume.name}
                  </h3>

                  <p
                    style={{ color: perfume.theme.muted }}
                    className="mt-4 max-w-lg text-base font-light leading-relaxed md:text-lg"
                  >
                    {perfume.tagline}
                  </p>

                  {/* Key Ingredients Reveal */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {[
                      ...perfume.notes.top.ingredients.slice(0, 1),
                      ...perfume.notes.heart.ingredients.slice(0, 1),
                      ...perfume.notes.base.ingredients.slice(0, 1),
                    ].map((ing) => (
                      <span
                        key={ing}
                        className="border border-current/20 px-3 py-1 text-[11px] tracking-[0.16em] uppercase opacity-80 transition-opacity group-hover:opacity-100"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  <p className="mt-7 font-mono text-lg">
                    From {formatINR(lowestPrice)}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link to={`/product/${perfume.slug}`}>
                      <MagneticButton variant={isLight ? "outline-dark" : "gold"}>
                        <span>Discover</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </MagneticButton>
                    </Link>

                    <button
                      type="button"
                      onClick={() => addItem(perfume, perfume.sizes[0], 1, true)}
                      className="min-h-[44px] border border-current/30 px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase transition-colors hover:border-current cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
