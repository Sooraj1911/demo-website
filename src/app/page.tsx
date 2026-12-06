import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VideoHero } from "@/components/sections/VideoHero";
import { FeaturedProduct } from "@/components/sections/FeaturedProduct";
import { ProductStorytelling } from "@/components/sections/ProductStorytelling";
import { ProductDetails } from "@/components/sections/ProductDetails";
import { ProductCollection } from "@/components/sections/ProductCollection";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { ProductQuickView } from "@/components/products/ProductQuickView";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { DemoCheckout } from "@/components/cart/DemoCheckout";
import { SlideDeck, SlideMeta } from "@/components/animations/SlideDeck";

const SLIDES: SlideMeta[] = [
  { id: "hero", label: "Intro" },
  { id: "flagship", label: "KOVA ONE" },
  { id: "storytelling", label: "Anatomy" },
  { id: "details", label: "Craft" },
  { id: "collection", label: "Collection" },
  { id: "philosophy", label: "Philosophy" },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <SlideDeck slides={SLIDES}>
          <VideoHero />
          <FeaturedProduct />
          <ProductStorytelling />
          <ProductDetails />
          <ProductCollection />
          <div>
            <BrandStatement />
            <Footer />
          </div>
        </SlideDeck>
      </main>

      {/* Interactive Overlays & Drawers */}
      <ProductQuickView />
      <CartDrawer />
      <DemoCheckout />
    </>
  );
}
