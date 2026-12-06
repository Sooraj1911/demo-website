import { Perfume } from "@/types/perfume";

export const BRAND_STORY_COPY = {
  eyebrow: "THE MAISON",
  statement: "Crafted to be remembered, not merely noticed.",
  philosophy:
    "Founded as an independent olfactory house, Maison KOVA composes small-batch extraits using cold-pressed citrus, slow-aged woods, and hand-finished crystal flacons.",
  heroImage: "/assets/brand/story-atelier.jpg",
  detailImage: "/assets/ingredients/base-notes.jpg",
  introVideo: "/assets/videos/intro.mp4",
  heroPoster: "/assets/brand/hero-poster.jpg",
};

export const PERFUMES: Perfume[] = [
  {
    id: "noir-absolu",
    slug: "noir-absolu",
    name: "NOIR ABSOLU",
    tagline: "Dark, woody, and ambergris wrapped in midnight smoke.",
    family: "Woody · Amber · Smoky",
    concentration: "Extrait de Parfum (Demo Spec)",
    isSignature: true,
    theme: {
      bg: "#0B0B0D",
      surface: "#171719",
      accent: "#C6A675",
      text: "#F5F0E8",
      muted: "#9A9389",
    },
    images: {
      bottle: "/assets/products/noir-absolu.jpg",
      gallery: [
        "/assets/products/noir-absolu.jpg",
        "/assets/products/noir-absolu-detail.jpg",
        "/assets/brand/hero-poster.jpg",
      ],
    },
    sizes: [
      { ml: 50, label: "50 ml", priceInr: 14500 },
      { ml: 100, label: "100 ml", priceInr: 19800 },
    ],
    notes: {
      top: {
        tier: "Top Notes",
        subtitle: "The First Impression",
        ingredients: ["Calabrian Bergamot", "Mandarin Peel", "Pink Pepper"],
        description:
          "A luminous, crisp opening of cold-pressed bergamot and crushed pink peppercorn that cuts through evening air.",
        image: "/assets/ingredients/top-notes.jpg",
        atmosphereBg: "#F5F0E8",
        atmosphereText: "#0B0B0D",
      },
      heart: {
        tier: "Heart Notes",
        subtitle: "The Soul of the Fragrance",
        ingredients: ["Night Jasmine", "Damask Rose", "Red Saffron"],
        description:
          "Spiced saffron threads and velvet rose petals warm on the skin, creating a magnetic, sensual core.",
        image: "/assets/ingredients/heart-notes.jpg",
        atmosphereBg: "#171719",
        atmosphereText: "#F5F0E8",
      },
      base: {
        tier: "Base Notes",
        subtitle: "The Lasting Memory",
        ingredients: ["Smoked Oud", "Golden Amber", "Mysore Sandalwood", "Skin Musk"],
        description:
          "Deep resinous amber, aged sandalwood, and dark oud settle into an unmistakable, lingering trail.",
        image: "/assets/ingredients/base-notes.jpg",
        atmosphereBg: "#0B0B0D",
        atmosphereText: "#F5F0E8",
      },
    },
    description:
      "NOIR ABSOLU is our signature study in shadow and warmth. It opens with a sharp flash of citrus spice before descending into smoked woods, golden amber, and intimate skin musk.",
    craftsmanship:
      "Housed in heavy smoked flint glass with a weighted champagne-gold brass cap and precision micro-mist French atomizer.",
    occasion: "Evening, black-tie gatherings, and cool midnight air.",
    usage:
      "Mist once onto pulse points—wrists, collarbone, and behind the ears—from 15 cm away. Allow the extrait to settle without rubbing.",
    demoNote: "Demonstration product specifications for showcase preview only.",
  },
  {
    id: "oud-imperial",
    slug: "oud-imperial",
    name: "OUD IMPÉRIAL",
    tagline: "Rich resinous oud and warm toasted spice.",
    family: "Oriental · Oud · Spice",
    concentration: "Extrait de Parfum (Demo Spec)",
    theme: {
      bg: "#171311",
      surface: "#221C18",
      accent: "#C6A675",
      text: "#F5F0E8",
      muted: "#B5A89A",
    },
    images: {
      bottle: "/assets/products/oud-imperial.jpg",
      gallery: [
        "/assets/products/oud-imperial.jpg",
        "/assets/products/noir-absolu-detail.jpg",
      ],
    },
    sizes: [
      { ml: 50, label: "50 ml", priceInr: 16200 },
      { ml: 100, label: "100 ml", priceInr: 22400 },
    ],
    notes: {
      top: {
        tier: "Top Notes",
        subtitle: "The First Impression",
        ingredients: ["Black Cardamom", "Nutmeg", "Bitter Orange"],
        description:
          "Aromatic roasted cardamom pods and bitter citrus zest ignite an opulent opening.",
        image: "/assets/ingredients/top-notes.jpg",
        atmosphereBg: "#E2D5C3",
        atmosphereText: "#171311",
      },
      heart: {
        tier: "Heart Notes",
        subtitle: "The Soul of the Fragrance",
        ingredients: ["Turkish Rose", "Incense Smoke", "Cypriol"],
        description:
          "Sacred frankincense curls around dark Turkish rose for ceremonial depth.",
        image: "/assets/ingredients/heart-notes.jpg",
        atmosphereBg: "#221C18",
        atmosphereText: "#F5F0E8",
      },
      base: {
        tier: "Base Notes",
        subtitle: "The Lasting Memory",
        ingredients: ["Aged Agarwood", "Labdanum", "Charred Cedar"],
        description:
          "Resinous agarwood and warm labdanum anchor the composition with regal authority.",
        image: "/assets/ingredients/base-notes.jpg",
        atmosphereBg: "#0B0B0D",
        atmosphereText: "#F5F0E8",
      },
    },
    description:
      "Opulent and architectural, OUD IMPÉRIAL balances smoky agarwood with dry roasted spices and golden labdanum.",
    craftsmanship:
      "Finished with a brushed bronze collar and thick-walled bevelled crystal base.",
    occasion: "Formal evenings, winter nights, and statement wear.",
    usage: "Apply 1–2 sprays to neck or coat lining for an enveloping aura.",
    demoNote: "Demonstration product specifications for showcase preview only.",
  },
  {
    id: "velvet-rose",
    slug: "velvet-rose",
    name: "VELVET ROSE",
    tagline: "Dewy Isparta petals draped in cashmere musk.",
    family: "Floral · Musky · Powdery",
    concentration: "Eau de Parfum (Demo Spec)",
    theme: {
      bg: "#F5F0E8",
      surface: "#EAE1D4",
      accent: "#8B542F",
      text: "#0B0B0D",
      muted: "#6E6459",
      isLight: true,
    },
    images: {
      bottle: "/assets/products/velvet-rose.jpg",
      gallery: [
        "/assets/products/velvet-rose.jpg",
        "/assets/products/noir-absolu-detail.jpg",
      ],
    },
    sizes: [
      { ml: 50, label: "50 ml", priceInr: 12400 },
      { ml: 100, label: "100 ml", priceInr: 16900 },
    ],
    notes: {
      top: {
        tier: "Top Notes",
        subtitle: "The First Impression",
        ingredients: ["Lychee Mist", "Pink Pepper", "White Pear"],
        description:
          "Crisp translucent fruit and gentle spice lift the petals into morning light.",
        image: "/assets/ingredients/top-notes.jpg",
        atmosphereBg: "#F5F0E8",
        atmosphereText: "#0B0B0D",
      },
      heart: {
        tier: "Heart Notes",
        subtitle: "The Soul of the Fragrance",
        ingredients: ["Centifolia Rose", "Florentine Iris", "Peony"],
        description:
          "Hand-harvested rose petals layered with powdery orris butter.",
        image: "/assets/ingredients/heart-notes.jpg",
        atmosphereBg: "#E2D5C3",
        atmosphereText: "#0B0B0D",
      },
      base: {
        tier: "Base Notes",
        subtitle: "The Lasting Memory",
        ingredients: ["White Cashmere", "Ambrette Seed", "Blonde Cedar"],
        description:
          "Soft botanical musk and pale cedarwood leave a silk-like finish.",
        image: "/assets/ingredients/base-notes.jpg",
        atmosphereBg: "#171719",
        atmosphereText: "#F5F0E8",
      },
    },
    description:
      "Neither overly sweet nor traditional—VELVET ROSE is a modern, tactile floral wrapped in cool orris and sheer cashmere.",
    craftsmanship:
      "Clear optical glass reveals the delicate blush-amber hue of the natural rose absolute.",
    occasion: "Day-to-evening elegance, galleries, and intimate dinners.",
    usage: "Mist lightly onto wrists and hairbrush for subtle movement.",
    demoNote: "Demonstration product specifications for showcase preview only.",
  },
  {
    id: "amber-mystique",
    slug: "amber-mystique",
    name: "AMBER MYSTIQUE",
    tagline: "Molten golden amber, benzoin, and Madagascar vanilla.",
    family: "Amber · Gourmand · Resinous",
    concentration: "Extrait de Parfum (Demo Spec)",
    theme: {
      bg: "#1A120B",
      surface: "#261B12",
      accent: "#C6A675",
      text: "#F5F0E8",
      muted: "#BFA992",
    },
    images: {
      bottle: "/assets/products/amber-mystique.jpg",
      gallery: [
        "/assets/products/amber-mystique.jpg",
        "/assets/products/noir-absolu-detail.jpg",
      ],
    },
    sizes: [
      { ml: 50, label: "50 ml", priceInr: 13800 },
      { ml: 100, label: "100 ml", priceInr: 18500 },
    ],
    notes: {
      top: {
        tier: "Top Notes",
        subtitle: "The First Impression",
        ingredients: ["Spiced Mandarin", "Cinnamon Bark", "Saffron"],
        description:
          "Sun-warmed citrus zest dusted with dry cinnamon and golden saffron.",
        image: "/assets/ingredients/top-notes.jpg",
        atmosphereBg: "#E2D5C3",
        atmosphereText: "#1A120B",
      },
      heart: {
        tier: "Heart Notes",
        subtitle: "The Soul of the Fragrance",
        ingredients: ["Siam Benzoin", "Myrrh", "Roasted Tonka"],
        description:
          "Balmy resins melt together into a velvety, honeyed heart.",
        image: "/assets/ingredients/heart-notes.jpg",
        atmosphereBg: "#261B12",
        atmosphereText: "#F5F0E8",
      },
      base: {
        tier: "Base Notes",
        subtitle: "The Lasting Memory",
        ingredients: ["Bourbon Vanilla", "Dark Amber", "Guaiac Wood"],
        description:
          "Unsweetened Madagascar vanilla bean and smoky guaiac linger through the night.",
        image: "/assets/ingredients/base-notes.jpg",
        atmosphereBg: "#0B0B0D",
        atmosphereText: "#F5F0E8",
      },
    },
    description:
      "Lush, radiant, and deeply comforting—AMBER MYSTIQUE glows like candlelight on polished bronze.",
    craftsmanship:
      "Crowned with a solid brass cap and engraved champagne-gold plaque.",
    occasion: "Autumn evenings, lounge wear, and celebratory nights.",
    usage: "Apply two sprays onto warm pulse points.",
    demoNote: "Demonstration product specifications for showcase preview only.",
  },
  {
    id: "citrus-eclat",
    slug: "citrus-eclat",
    name: "CITRUS ÉCLAT",
    tagline: "Sunlit neroli, crushed verbena, and mineral vetiver.",
    family: "Citrus · Aromatic · Fresh",
    concentration: "Eau de Parfum (Demo Spec)",
    theme: {
      bg: "#E2D5C3",
      surface: "#EDE4D7",
      accent: "#0B0B0D",
      text: "#0B0B0D",
      muted: "#5A5248",
      isLight: true,
    },
    images: {
      bottle: "/assets/products/citrus-eclat.jpg",
      gallery: [
        "/assets/products/citrus-eclat.jpg",
        "/assets/products/noir-absolu-detail.jpg",
      ],
    },
    sizes: [
      { ml: 50, label: "50 ml", priceInr: 10900 },
      { ml: 100, label: "100 ml", priceInr: 14800 },
    ],
    notes: {
      top: {
        tier: "Top Notes",
        subtitle: "The First Impression",
        ingredients: ["Amalfi Lemon", "Bergamot", "Crushed Verbena"],
        description:
          "Sparkling Mediterranean citrus peel pressed fresh for instant radiance.",
        image: "/assets/ingredients/top-notes.jpg",
        atmosphereBg: "#F5F0E8",
        atmosphereText: "#0B0B0D",
      },
      heart: {
        tier: "Heart Notes",
        subtitle: "The Soul of the Fragrance",
        ingredients: ["Tunisian Neroli", "White Tea", "Petitgrain"],
        description:
          "Bitter orange blossom and crisp green tea leaves bring effortless poise.",
        image: "/assets/ingredients/heart-notes.jpg",
        atmosphereBg: "#E2D5C3",
        atmosphereText: "#0B0B0D",
      },
      base: {
        tier: "Base Notes",
        subtitle: "The Lasting Memory",
        ingredients: ["Haitian Vetiver", "White Cedar", "Mineral Musk"],
        description:
          "Dry, sun-bleached vetiver roots keep the freshness grounded for hours.",
        image: "/assets/ingredients/base-notes.jpg",
        atmosphereBg: "#171719",
        atmosphereText: "#F5F0E8",
      },
    },
    description:
      "Bright, tailored, and architectural—CITRUS ÉCLAT captures Mediterranean sunlight over cool stone.",
    craftsmanship:
      "Presented in crystal glass with a satin-finished champagne atomizer.",
    occasion: "Daytime, warm climates, and crisp linen mornings.",
    usage: "Spray generously across neck and shoulders after morning shower.",
    demoNote: "Demonstration product specifications for showcase preview only.",
  },
];

export const SIGNATURE_PERFUME = PERFUMES[0];
export const COLLECTION_PERFUMES = PERFUMES.slice(1);
