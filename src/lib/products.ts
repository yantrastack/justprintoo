// Client designs, one folder per product slug, shown in file-name order.
const designs = import.meta.glob<string>("../assets/products/*/*.webp", { eager: true, import: "default" });

function gallery(slug: string): string[] {
  return Object.keys(designs)
    .filter((path) => path.includes(`/products/${slug}/`))
    .sort()
    .map((path) => designs[path]);
}

export type Category = "corporate" | "apparel" | "life-events";

export type PaperOption = { id: string; label: string; multiplier: number };
export type FinishOption = { id: string; label: string; add: number };
export type TurnaroundOption = { id: string; label: string; multiplier: number; days: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  tagline: string;
  description: string;
  basePrice: number | null; // per unit at qty=100, standard paper, no finish, standard turnaround; null = quote on WhatsApp
  minQty: number;
  qtySteps: number[];
  papers: PaperOption[];
  finishes: FinishOption[];
  turnarounds: TurnaroundOption[];
  emoji: string;
  image: string;
  gallery: string[];
};

const commonTurnaround: TurnaroundOption[] = [
  { id: "standard", label: "Standard", multiplier: 1, days: "5-7 days" },
  { id: "express", label: "Express", multiplier: 1.4, days: "2-3 days" },
  { id: "rush", label: "Rush", multiplier: 1.85, days: "24 hours" },
];

const paperTiers: PaperOption[] = [
  { id: "standard", label: "Standard 80 GSM", multiplier: 1 },
  { id: "premium", label: "Premium 130 GSM", multiplier: 1.35 },
  { id: "luxury", label: "Luxury 300 GSM", multiplier: 1.85 },
];

const finishOptions: FinishOption[] = [
  { id: "none", label: "None", add: 0 },
  { id: "matte", label: "Matte Lamination", add: 0.6 },
  { id: "glossy", label: "Glossy Lamination", add: 0.7 },
  { id: "uv", label: "Spot UV", add: 1.2 },
];

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  { id: "corporate", label: "Corporate", blurb: "Stationery & office essentials" },
  { id: "apparel", label: "Apparel & Merch", blurb: "Wearables and branded goods" },
  { id: "life-events", label: "Life Events", blurb: "Cards for every occasion" },
];

// Order set by the client; keep it.
const CATALOG: Omit<Product, "image" | "gallery">[] = [
  {
    slug: "tshirt-printing",
    name: "T-Shirts Printing",
    category: "apparel",
    tagline: "DTG, screen & sublimation",
    description: "Premium cotton tees printed with vivid, wash-proof inks. Team jerseys, event tees and merch drops made easy.",
    basePrice: 349,
    minQty: 1,
    qtySteps: [1, 10, 25, 50, 100, 250],
    papers: [
      { id: "cotton", label: "180 GSM Cotton", multiplier: 1 },
      { id: "biopique", label: "220 GSM Bio-Pique", multiplier: 1.35 },
      { id: "drifit", label: "Dri-Fit Polyester", multiplier: 1.5 },
    ],
    finishes: [
      { id: "single", label: "Single Side", add: 0 },
      { id: "double", label: "Front + Back", add: 0.35 },
      { id: "allover", label: "All-Over Print", add: 0.85 },
    ],
    turnarounds: commonTurnaround,
    emoji: "👕",
  },
  {
    slug: "flex-banners",
    name: "Flex Banners",
    category: "corporate",
    tagline: "Events, shops & functions",
    description: "Flex banners for weddings, housewarmings, birthdays, shops and business promotions, printed with your photos and text in Telugu or English.",
    basePrice: null,
    minQty: 1,
    qtySteps: [1, 2, 5, 10, 25],
    papers: [],
    finishes: [],
    turnarounds: commonTurnaround,
    emoji: "🎏",
  },
  {
    slug: "cap-printing",
    name: "Caps Printing",
    category: "apparel",
    tagline: "Embroidered & printed caps",
    description: "Structured baseball caps with embroidered or printed logos. Perfect for teams, cafes and giveaways.",
    basePrice: 249,
    minQty: 5,
    qtySteps: [5, 10, 25, 50, 100],
    papers: [
      { id: "cotton", label: "Cotton Twill", multiplier: 1 },
      { id: "trucker", label: "Trucker Mesh", multiplier: 1.15 },
      { id: "premium", label: "Premium Structured", multiplier: 1.4 },
    ],
    finishes: [
      { id: "print", label: "Vinyl Print", add: 0 },
      { id: "embroidery", label: "Embroidery", add: 0.5 },
    ],
    turnarounds: commonTurnaround,
    emoji: "🧢",
  },
  {
    slug: "photo-frames",
    name: "Photo Frames",
    category: "life-events",
    tagline: "Personalised framed prints & wall sets",
    description: "Museum-grade photo prints in premium wooden and synthetic frames — single portraits, couple frames with artistic overlays, and multi-frame wall collage sets. Ideal for weddings, anniversaries and home décor.",
    basePrice: 349,
    minQty: 1,
    qtySteps: [1, 2, 5, 10, 25],
    papers: [
      { id: "synthetic", label: "Synthetic Black Frame", multiplier: 1 },
      { id: "wooden", label: "Premium Wooden Frame", multiplier: 1.5 },
      { id: "collage", label: "12-Piece Collage Set", multiplier: 3.2 },
    ],
    finishes: [
      { id: "glossy", label: "Glossy Photo Print", add: 0 },
      { id: "matte", label: "Matte Fine-Art Print", add: 0.25 },
      { id: "canvas", label: "Canvas Texture", add: 0.55 },
    ],
    turnarounds: commonTurnaround,
    emoji: "🖼️",
  },
  {
    slug: "key-chains",
    name: "Key-Chains",
    category: "apparel",
    tagline: "Photo, logo & name key-chains",
    description: "Custom key-chains with your photo, name or company logo. Good for gifts, shops and business promotion.",
    basePrice: null,
    minQty: 1,
    qtySteps: [1, 10, 25, 50, 100],
    papers: [],
    finishes: [],
    turnarounds: commonTurnaround,
    emoji: "🔑",
  },
  {
    slug: "hospital-files",
    name: "Hospital Files & Printing Stationery",
    category: "corporate",
    tagline: "Patient records, OPD & case sheets",
    description: "Custom hospital and clinic stationery — patient case files, OPD cards, prescription pads, lab report folders and discharge summaries. Plastic patient files and X-ray covers are also available on request. Branded with your hospital logo and department colour codes.",
    basePrice: 14,
    minQty: 100,
    qtySteps: [100, 250, 500, 1000, 2500],
    papers: [
      { id: "standard", label: "Standard 100 GSM", multiplier: 1 },
      { id: "premium", label: "Premium 170 GSM Folder", multiplier: 1.45 },
      { id: "luxury", label: "Hard Cover 300 GSM", multiplier: 2.1 },
    ],
    finishes: [
      { id: "none", label: "None", add: 0 },
      { id: "matte", label: "Matte Lamination", add: 0.5 },
      { id: "index", label: "Index Tabs + Punching", add: 0.8 },
    ],
    turnarounds: commonTurnaround,
    emoji: "🏥",
  },
  {
    slug: "visiting-cards",
    name: "Visiting Cards",
    category: "corporate",
    tagline: "Business cards for every trade",
    description: "Visiting cards for shops, professionals and companies, designed with your logo and contact details.",
    basePrice: null,
    minQty: 100,
    qtySteps: [100, 250, 500, 1000, 2000],
    papers: [],
    finishes: [],
    turnarounds: commonTurnaround,
    emoji: "💼",
  },
  {
    slug: "bill-books",
    name: "Bill Books",
    category: "corporate",
    tagline: "Duplicate & triplicate invoice books",
    description: "Numbered carbonless bill books with your logo, GST fields and custom columns. Perfect for retail, wholesale and service businesses.",
    basePrice: 2.4,
    minQty: 50,
    qtySteps: [50, 100, 250, 500, 1000],
    papers: paperTiers,
    finishes: [{ id: "none", label: "None", add: 0 }, { id: "matte", label: "Matte Cover", add: 0.4 }],
    turnarounds: commonTurnaround,
    emoji: "📒",
  },
  {
    slug: "pamphlets",
    name: "Pamphlets",
    category: "corporate",
    tagline: "A5 / A4 full-colour flyers",
    description: "Vibrant, full-colour pamphlets printed on both sides. Great for promotions, launches and door drops.",
    basePrice: 1.2,
    minQty: 100,
    qtySteps: [100, 500, 1000, 2500, 5000],
    papers: paperTiers,
    finishes: finishOptions,
    turnarounds: commonTurnaround,
    emoji: "📰",
  },
  {
    slug: "rubber-stamps",
    name: "Rubber Stamps",
    category: "corporate",
    tagline: "Self-inking & wooden stamps",
    description: "Laser-engraved rubber stamps with sharp impressions. Choose self-inking, pre-inked or classic wooden handles.",
    basePrice: 180,
    minQty: 1,
    qtySteps: [1, 2, 5, 10, 25],
    papers: [
      { id: "wood", label: "Wooden Handle", multiplier: 1 },
      { id: "selfink", label: "Self-Inking", multiplier: 1.6 },
      { id: "preink", label: "Pre-Inked Pro", multiplier: 2.2 },
    ],
    finishes: [{ id: "none", label: "Standard", add: 0 }, { id: "dater", label: "With Dater", add: 0.5 }],
    turnarounds: commonTurnaround,
    emoji: "🖊️",
  },
  {
    slug: "invitation-cards",
    name: "Invitation Cards",
    category: "life-events",
    tagline: "Wedding, birthday & function cards",
    description: "Invitation cards for weddings, birthdays and saree functions, and death ceremony cards, in Telugu or English.",
    basePrice: null,
    minQty: 50,
    qtySteps: [50, 100, 250, 500, 1000],
    papers: [],
    finishes: [],
    turnarounds: commonTurnaround,
    emoji: "💌",
  },
];

export const PRODUCTS: Product[] = CATALOG.map((p) => {
  const images = gallery(p.slug);
  return { ...p, image: images[0], gallery: images };
});

export type SelectedOptions = {
  quantity: number;
  paperId: string;
  finishId: string;
  turnaroundId: string;
};

export function computePrice(product: Product, opts: SelectedOptions): number | null {
  if (product.basePrice === null) return null;
  const paper = product.papers.find((p) => p.id === opts.paperId) ?? product.papers[0];
  const finish = product.finishes.find((f) => f.id === opts.finishId) ?? product.finishes[0];
  const turnaround = product.turnarounds.find((t) => t.id === opts.turnaroundId) ?? product.turnarounds[0];
  const unit = product.basePrice * paper.multiplier * (1 + finish.add) * turnaround.multiplier;
  // Volume discount for larger runs
  const volumeDiscount = opts.quantity >= 1000 ? 0.82 : opts.quantity >= 500 ? 0.9 : opts.quantity >= 250 ? 0.95 : 1;
  return Math.round(unit * opts.quantity * volumeDiscount);
}

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatINR(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
