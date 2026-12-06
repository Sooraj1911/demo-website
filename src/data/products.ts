import {
  DetailShowcaseBlock,
  Product,
  StorytellingStage,
} from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "kova-one",
    slug: "kova-one",
    name: "KOVA ONE",
    category: "FLAGSHIP ARCHITECTURAL SPEAKER",
    tagline: "Monolithic 360° reference acoustic instrument.",
    shortDescription:
      "CNC-milled anodized aluminum enclosure with 600W tri-amplified spatial dispersion.",
    description:
      "KOVA ONE is our flagship architectural speaker. Machined from a single 14 kg billet of 6061-T6 aluminum, it eliminates cabinet resonance entirely while projecting a coherent 360-degree soundstage calibrated to your room in real time.",
    priceInr: 149000,
    isFlagship: true,
    images: {
      main: "/products/kova-one-main.jpg",
      secondary: "/products/kova-one-detail.jpg",
      detail: "/images/hero-poster.jpg",
    },
    variants: [
      { id: "obsidian", name: "Obsidian Anodized", colorHex: "#151515" },
      { id: "champagne", name: "Champagne Titanium", colorHex: "#B49B72" },
      { id: "raw-silver", name: "Raw Bead-Blasted", colorHex: "#C7C7C4" },
    ],
    features: [
      "600W Class-D tri-amplified acoustic array",
      "Real-time LiDAR & Dual-Mic Room Calibration",
      "Lossless Wi-Fi 6E, AirPlay 2, Roon Ready & Optical",
      "Diamond-knurled solid brass tactile volume ring",
    ],
    specs: [
      { label: "Frequency Response", value: "24 Hz – 40 kHz (±1.5 dB)" },
      { label: "Enclosure", value: "CNC 6061-T6 Billet Aluminum" },
      { label: "Amplification", value: "600W RMS Tri-Amp" },
      { label: "Weight", value: "14.2 kg" },
    ],
  },
  {
    id: "kova-arc",
    slug: "kova-arc",
    name: "KOVA ARC",
    category: "PLANAR MAGNETIC HEADPHONES",
    tagline: "Studio-grade intimacy, untethered.",
    shortDescription:
      "Ultra-thin 98mm planar drivers wrapped in lambskin and bead-blasted titanium.",
    description:
      "Engineered for zero-fatigue reference listening, KOVA ARC pairs custom 98mm nanometric planar magnetic transducers with an open-weave acoustic grille and hand-stitched full-grain lambskin cushions.",
    priceInr: 64900,
    images: {
      main: "/products/kova-arc-main.jpg",
      secondary: "/products/kova-one-detail.jpg",
    },
    variants: [
      { id: "charcoal", name: "Charcoal / Gold", colorHex: "#242424" },
      { id: "stone", name: "Warm Stone", colorHex: "#D4D2CC" },
    ],
    features: [
      "98mm custom nanometric planar magnetic drivers",
      "Lossless USB-C DAC mode (32-bit / 384 kHz)",
      "45-hour battery with adaptive hybrid ANC",
      "Replaceable magnetic memory-foam lambskin pads",
    ],
    specs: [
      { label: "Driver", value: "98mm Planar Magnetic" },
      { label: "Impedance", value: "32 Ω" },
      { label: "Weight", value: "340 g" },
      { label: "Battery Life", value: "45 Hours" },
    ],
  },
  {
    id: "kova-pulse",
    slug: "kova-pulse",
    name: "KOVA PULSE",
    category: "PORTABLE ACOUSTIC CORE",
    tagline: "Monumental clarity in the palm of your hand.",
    shortDescription:
      "IP67-rated brushed titanium portable speaker with dual force-cancelling woofers.",
    description:
      "Designed to travel without compromise. KOVA PULSE packs dual opposing force-cancelling bass radiators and a beryllium dome tweeter into a weather-sealed Grade 5 titanium cylinder.",
    priceInr: 34900,
    images: {
      main: "/products/kova-pulse-main.jpg",
      secondary: "/products/kova-one-main.jpg",
    },
    variants: [
      { id: "titanium", name: "Brushed Titanium", colorHex: "#8A8D8F" },
      { id: "obsidian", name: "Obsidian Matte", colorHex: "#151515" },
    ],
    features: [
      "Dual opposing force-cancelling woofers",
      "IP67 dust & water resistant titanium chassis",
      "24-hour continuous playback with USB-C PD",
      "Instant stereo pairing with a second PULSE",
    ],
    specs: [
      { label: "Frequency Response", value: "42 Hz – 28 kHz" },
      { label: "Protection", value: "IP67 Weather Sealed" },
      { label: "Battery", value: "24 Hours" },
      { label: "Weight", value: "890 g" },
    ],
  },
  {
    id: "kova-dock",
    slug: "kova-dock",
    name: "KOVA DOCK",
    category: "REFERENCE DAC & AMPLIFIER",
    tagline: "Pure signal conversion sculpted in solid metal.",
    shortDescription:
      "Balanced R-2R ladder DAC and Class-A headphone stage with tactile rotary control.",
    description:
      "KOVA DOCK serves as the silent heart of any desktop reference system. Built around a discrete 24-bit R-2R resistor ladder and an optically isolated volume attenuator, it delivers vanishingly low noise.",
    priceInr: 48900,
    images: {
      main: "/products/kova-dock-main.jpg",
      secondary: "/products/kova-one-detail.jpg",
    },
    variants: [
      { id: "obsidian", name: "Obsidian / Brass", colorHex: "#141414" },
      { id: "silver", name: "Natural Anodized", colorHex: "#D0CFCB" },
    ],
    features: [
      "Discrete 24-bit R-2R Ladder DAC architecture",
      "Pure Class-A balanced 4.4mm & XLR outputs",
      "Optical encoder champagne-gold volume wheel",
      "Zero-jitter femtosecond master clock",
    ],
    specs: [
      { label: "Architecture", value: "Discrete R-2R + Class-A" },
      { label: "Dynamic Range", value: "131 dB" },
      { label: "Outputs", value: "4.4mm Pentaconn, 6.35mm, XLR" },
      { label: "Chassis", value: "Machined Aluminum" },
    ],
  },
];

export const FLAGSHIP_PRODUCT = PRODUCTS[0];

export const STORYTELLING_STAGES: StorytellingStage[] = [
  {
    number: "01",
    title: "Designed with Purpose",
    subtitle: "Architectural Monolith",
    description:
      "Sculpted to disappear into modern interiors yet command attention up close. Every radial perforation is laser-drilled at variable angles to disperse high frequencies uniformly without diffraction.",
    metric: "1,480 Precision Acoustic Ports",
    image: "/products/kova-one-main.jpg",
  },
  {
    number: "02",
    title: "Engineered for Performance",
    subtitle: "Adaptive Spatial Intelligence",
    description:
      "Inside the rigid aluminum core, three custom Class-D amplifiers drive an upward-firing waveguide and dual opposing woofers. Continuous room mapping adapts bass and phase within milliseconds.",
    metric: "24 Hz — 40 kHz Reference Response",
    image: "/images/hero-poster.jpg",
  },
  {
    number: "03",
    title: "Crafted to Perfection",
    subtitle: "Tactile Honesty",
    description:
      "A solid champagne-gold brass dial glides on ceramic bearings with micro-detent haptic feedback. Bead-blasted surfaces are hand-inspected and anodized for an enduring satin finish.",
    metric: "6061-T6 Aerospace Billet",
    image: "/products/kova-one-detail.jpg",
  },
];

export const DETAIL_SHOWCASE_BLOCKS: DetailShowcaseBlock[] = [
  {
    eyebrow: "MATERIAL & BUILD",
    title: "Zero plastic. Zero resonance.",
    description:
      "Conventional speaker cabinets color the sound with unwanted vibration. KOVA ONE is milled from a solid block of 6061-T6 aluminum alloy, creating an inert acoustic chamber that lets only the transducer speak.",
    image: "/products/kova-one-detail.jpg",
    align: "left",
    specs: [
      { label: "Wall Thickness", value: "12.5 mm CNC Billet" },
      { label: "Surface Finish", value: "Type-III Hard Anodized" },
      { label: "Control Interface", value: "Ceramic-Bearing Brass Ring" },
    ],
  },
  {
    eyebrow: "ACOUSTIC ARCHITECTURE",
    title: "360° coherent soundstage.",
    description:
      "A custom beryllium tweeter fires upward into a precision-turned parabolic reflector, bathing the entire room in phase-accurate detail regardless of where you sit.",
    image: "/products/kova-one-main.jpg",
    align: "right",
    specs: [
      { label: "Dispersion", value: "360° Horizontal / 120° Vertical" },
      { label: "THD+N", value: "< 0.008% @ 100W" },
      { label: "Connectivity", value: "Wi-Fi 6E, AirPlay 2, Toslink, USB-C" },
    ],
  },
];
