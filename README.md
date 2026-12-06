# MAISON KOVA — Cinematic GSAP Perfume E-Commerce Prototype

A luxury fragrance showcase and interactive e-commerce demonstration built with **React + Vite**, **TypeScript**, **Tailwind CSS**, **GSAP** (`ScrollTrigger`, `SplitText`, `Flip`, `@gsap/react`), **Lenis**, **Canvas 2D Atomizer Mist**, **React Router**, **Zustand**, and **Lucide React**.

> **Demonstration Notice:** All product specifications, pricing, and checkout flows are local frontend demonstrations. No backend or payment gateway is connected.

---

## Setup & Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build for production (outputs to dist/)
npm run build

# Preview production build
npm run preview
```

---

## GSAP Animation Architecture

- **Centralized Plugin Setup ([src/utils/gsapConfig.ts](src/utils/gsapConfig.ts)):** Registers `ScrollTrigger`, `SplitText`, `Flip`, and `useGSAP` in one place with shared easing presets.
- **Lenis + ScrollTrigger Sync ([src/components/animations/SmoothScroll.tsx](src/components/animations/SmoothScroll.tsx)):** Drives Lenis from `gsap.ticker` and updates `ScrollTrigger` on every scroll frame.
- **Scene 01 — Cinematic Intro ([src/components/intro/CinematicIntro.tsx](src/components/intro/CinematicIntro.tsx)):** Timeline-driven mask reveal, `SplitText` headline, mute/unmute, progress bar, and `sessionStorage` once-per-session gating with instant **Skip Intro**.
- **Scene 02 — Atomized Perfume Spray ([src/components/fragrance/PerfumeSprayCanvas.tsx](src/components/fragrance/PerfumeSprayCanvas.tsx)):** Pinned desktop `ScrollTrigger` sequence (`gsap.matchMedia`) driving a deterministic Canvas 2D cone mist of micro-droplets, plus an independent **Spray Essence** button.
- **Scene 03 — Fragrance Notes Pyramid ([src/components/fragrance/FragranceNotes.tsx](src/components/fragrance/FragranceNotes.tsx)):** Interactive Top / Heart / Base tabs with background atmosphere transitions and staggered ingredient reveals.
- **Scene 04 — Signature Product Storytelling ([src/components/products/ProductStorytelling.tsx](src/components/products/ProductStorytelling.tsx)):** 5-chapter pinned bottle storytelling for **NOIR ABSOLU** ending with size/quantity selection and bag integration.
- **Scene 05 — Collection & Flip Cart ([src/components/products/CollectionShowcase.tsx](src/components/products/CollectionShowcase.tsx), [src/components/cart/CartDrawer.tsx](src/components/cart/CartDrawer.tsx)):** Alternating themed perfume sections, dynamic `/product/:slug` detail pages, and `GSAP Flip` animations inside the `localStorage`-persisted Zustand shopping bag.

---

## Replacing Assets & Products

- **Perfume Catalog & Notes:** Edit `PERFUMES` and `BRAND_STORY_COPY` in [src/data/perfumes.ts](src/data/perfumes.ts).
- **Intro Video & Poster:** Replace `public/assets/videos/intro.mp4` and `public/assets/brand/hero-poster.jpg`.
- **Product & Ingredient Images:** Replace files in `public/assets/products/` and `public/assets/ingredients/`.
- **Color Tokens & Typography:** Edit CSS variables in [src/styles/index.css](src/styles/index.css).
