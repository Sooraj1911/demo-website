import { VideoHero } from "@/components/hero/VideoHero";
import { InteractivePerfumeSpray } from "@/components/fragrance/InteractivePerfumeSpray";
import { FragranceNotes } from "@/components/fragrance/FragranceNotes";
import { ProductStorytelling } from "@/components/products/ProductStorytelling";
import { CollectionShowcase } from "@/components/products/CollectionShowcase";
import { BrandStory } from "@/components/fragrance/BrandStory";
import { Footer } from "@/components/layout/Footer";

export function HomePage() {
  return (
    <>
      <main>
        <VideoHero />
        <InteractivePerfumeSpray />
        <FragranceNotes />
        <ProductStorytelling />
        <CollectionShowcase />
        <BrandStory />
      </main>
      <Footer />
    </>
  );
}
