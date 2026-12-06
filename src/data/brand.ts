export const BRAND_CONFIG = {
  name: "KOVA",
  fullName: "KOVA Acoustics",
  tagline: "Precision Acoustic Instruments",
  description:
    "KOVA engineers architectural sound instruments from solid billet aluminum, titanium, and acoustic textiles — designed for listeners who hear the room as clearly as the note.",
  hero: {
    eyebrow: "SERIES 01 — ACOUSTIC ARCHITECTURE",
    headline: "Beyond the Ordinary.",
    subheadline: "Engineered with precision. Designed to inspire.",
    ctaLabel: "Discover the Experience",
    videoSrc: "/videos/hero.mp4",
    posterSrc: "/images/hero-poster.jpg",
  },
  statement: {
    eyebrow: "THE KOVA PHILOSOPHY",
    headline: "We don't follow standards. We create them.",
    description:
      "Every curve is milled from a single block of aerospace-grade aluminum. Every acoustic chamber is tuned by hand in our Bengaluru & Zurich laboratories. Zero plastic resonance. Pure, uncolored sound.",
    backgroundImage: "/images/brand-statement.jpg",
  },
  navigation: [
    { label: "Home", href: "#hero" },
    { label: "Products", href: "#collection" },
    { label: "About", href: "#philosophy" },
  ],
  footer: {
    copyright: `© ${new Date().getFullYear()} KOVA Acoustics. All rights reserved. Demonstration Prototype.`,
    links: {
      products: [
        { label: "KOVA ONE", href: "#flagship" },
        { label: "KOVA ARC", href: "#collection" },
        { label: "KOVA PULSE", href: "#collection" },
        { label: "KOVA DOCK", href: "#collection" },
      ],
      company: [
        { label: "Philosophy", href: "#philosophy" },
        { label: "Craftsmanship", href: "#details" },
        { label: "Acoustic Lab", href: "#storytelling" },
        { label: "Contact", href: "#footer" },
      ],
    },
    socials: [
      { label: "Instagram", href: "#footer" },
      { label: "X / Twitter", href: "#footer" },
      { label: "YouTube", href: "#footer" },
    ],
  },
};
