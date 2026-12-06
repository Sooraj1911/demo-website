# KOVA Acoustics — Luxury Product Showcase & E-Commerce Prototype

A cinematic, editorial product showcase and interactive frontend e-commerce prototype built with **Next.js (TypeScript)**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis**, **Motion**, and **Lucide React**.

> **Note:** This is a standalone frontend demonstration using local state and dummy product data. No backend, external APIs, authentication, or real payment processing are included.

---

## Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**

   ```bash
   npm run build
   npm start
   ```

---

## Project Architecture

```text
src/
  app/
    page.tsx              # Homepage assembling all 10 sections & interactive overlays
    layout.tsx            # Font setup (Plus Jakarta Sans & Geist Mono), StoreProvider & SmoothScroll
    globals.css           # Centralized CSS design tokens & theme variables
  components/
    layout/
      Header.tsx          # Transparent-to-solid header, animated mobile menu, live bag counter
      Footer.tsx          # Minimal footer with navigation & Lenis Back-to-Top
    sections/
      VideoHero.tsx       # Full-screen cinematic hero video with poster fallback & play/pause
      FeaturedProduct.tsx # Flagship product launch with parallax & scale reveal
      ProductStorytelling.tsx # 3-stage sticky GSAP ScrollTrigger storytelling (stacks on mobile)
      ProductDetails.tsx  # Alternating editorial split-screen detail showcase & specs
      ProductCollection.tsx # Responsive 4-product grid (4 cols desktop, 2 tablet, 1 mobile)
      BrandStatement.tsx  # Full-width brand philosophy with parallax backdrop
    products/
      ProductCard.tsx     # Product card with hover zoom & secondary image crossfade
      ProductQuickView.tsx # Animated modal with gallery, finish swatches & quantity selector
    cart/
      CartDrawer.tsx      # Slide-over shopping bag with live INR subtotal & empty state
      DemoCheckout.tsx    # Demo order summary & simulated order confirmation
    animations/
      SmoothScroll.tsx    # Lenis + GSAP ScrollTrigger ticker synchronization
      RevealText.tsx      # Scroll-triggered editorial typography reveal
      RevealImage.tsx     # Clip-path image mask reveal & optional parallax
      MagneticButton.tsx  # Pointer-fine desktop magnetic hover interaction
    ui/
      Button.tsx          # Reusable editorial button variants
  data/
    brand.ts              # Centralized brand identity, copy, navigation & footer links
    products.ts           # Centralized 4-product catalog, storytelling stages & detail blocks
  context/
    StoreContext.tsx      # Local state for shopping bag, quick view & demo checkout
  hooks/
    useMediaQuery.ts
    usePrefersReducedMotion.ts
  lib/
    format.ts             # INR currency formatter (Intl.NumberFormat en-IN)
  types/
    index.ts              # TypeScript interfaces
```

---

## Customization Guide

### 1. Replacing Branding & Copy
Edit [`src/data/brand.ts`](src/data/brand.ts):
- Update `name`, `fullName`, `tagline`, and `description`.
- Change `hero` headlines, CTA label, `videoSrc`, and `posterSrc`.
- Update `statement` headline, description, and `backgroundImage`.
- Modify `navigation` and `footer` links without touching component code.

### 2. Replacing Products & Pricing
Edit [`src/data/products.ts`](src/data/products.ts):
- Update the `PRODUCTS` array (names, categories, descriptions, `priceInr`, `variants`, `features`, `specs`, and `images` paths).
- Update `STORYTELLING_STAGES` (the 3 scroll-triggered chapters) and `DETAIL_SHOWCASE_BLOCKS`.

### 3. Replacing Images & Hero Video
Drop your media files into `public/`:
- **Hero Video:** Replace `public/videos/hero.mp4` (recommended: 10–15s H.264 MP4, muted, ~1080p/1440p).
- **Hero Poster Fallback:** Replace `public/images/hero-poster.jpg`.
- **Brand Statement Backdrop:** Replace `public/images/brand-statement.jpg`.
- **Product Photography:** Replace files in `public/products/` (`kova-one-main.jpg`, `kova-one-detail.jpg`, `kova-arc-main.jpg`, `kova-pulse-main.jpg`, `kova-dock-main.jpg`).

### 4. Customizing Colors & Design Tokens
Edit the CSS custom properties at the top of [`src/app/globals.css`](src/app/globals.css):
- `--color-bg-primary` (`#0A0A0A`)
- `--color-bg-secondary` (`#F5F5F3`)
- `--color-text-dark` (`#111111`)
- `--color-text-light` (`#FFFFFF`)
- `--color-text-secondary` (`#8C8C8C`)
- `--color-accent` (`#B49B72`)
