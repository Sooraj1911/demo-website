import React, { useCallback, useState } from "react";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { HeroSection } from "@/components/hero/HeroSection";
import { PerfumeSprayCanvas } from "@/components/fragrance/PerfumeSprayCanvas";
import { FragranceNotes } from "@/components/fragrance/FragranceNotes";
import { ProductStorytelling } from "@/components/products/ProductStorytelling";
import { CollectionShowcase } from "@/components/products/CollectionShowcase";
import { BrandStory } from "@/components/fragrance/BrandStory";
import { Footer } from "@/components/layout/Footer";
import { refreshScrollTriggers } from "@/utils/gsapConfig";

export function HomePage() {
  const [introKey, setIntroKey] = useState(0);
  const [forceIntro, setForceIntro] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setForceIntro(false);
    setTimeout(() => {
      refreshScrollTriggers();
    }, 80);
  }, []);

  const handleReplayIntro = () => {
    setForceIntro(true);
    setIntroKey((k) => k + 1);
  };

  return (
    <>
      <CinematicIntro
        key={introKey}
        forceShow={forceIntro}
        onComplete={handleIntroComplete}
      />
      <main>
        <HeroSection onReplayIntro={handleReplayIntro} />
        <PerfumeSprayCanvas />
        <FragranceNotes />
        <ProductStorytelling />
        <CollectionShowcase />
        <BrandStory />
      </main>
      <Footer />
    </>
  );
}
