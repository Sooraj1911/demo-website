import React from "react";
import { BRAND_STORY_COPY } from "@/data/perfumes";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { RevealImage } from "@/components/animations/RevealImage";

export function BrandStory() {
  return (
    <section
      id="brand-story"
      className="bg-[#F5F0E8] py-24 text-[#0B0B0D] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#8B542F]">
              {BRAND_STORY_COPY.eyebrow}
            </p>

            <AnimatedText
              as="h2"
              splitBy="words"
              className="mt-5 text-display-lg font-light text-[#0B0B0D]"
            >
              {BRAND_STORY_COPY.statement}
            </AnimatedText>

            <AnimatedText
              as="p"
              splitBy="lines"
              delay={0.15}
              className="mt-7 max-w-xl text-base font-light leading-relaxed text-[#0B0B0D]/75 md:text-lg"
            >
              {BRAND_STORY_COPY.philosophy}
            </AnimatedText>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <RevealImage
                src={BRAND_STORY_COPY.heroImage}
                alt="Maison KOVA Atelier"
                parallax
                className="col-span-8 aspect-[4/5]"
              />
              <RevealImage
                src={BRAND_STORY_COPY.detailImage}
                alt="Rare botanical resin ingredients"
                className="col-span-4 mt-12 aspect-[3/4]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
