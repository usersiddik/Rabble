/**
 * The catalogue. Typed so real products drop in without touching components.
 *
 * ⚠ SAMPLE CATALOGUE — names, prices, fabrics and descriptions are placeholders written
 *   around stock photographs, so the store can be designed and tested. Replace them with
 *   the real pieces (and the photos with RABBLE's own shoot) before launch.
 *
 * Two lines:
 *  - printed tees for men, women and both (`gender: "unisex"` shows in both collections)
 *  - dresses for women (from a partner label — `partner: true`)
 *
 * Images (keys into `content/photos.ts`):
 *  - `frontImage` / `backImage`: transparent cutouts of the piece — the rack, stages and cards hang these
 *  - `photo`: a full-frame photograph of the piece (e.g. a dress on a model) when there's no cutout
 *  - `gallery`: more photographs of the same piece
 *  `art` stays as the swatch colour and the drawn fallback.
 */

import type { GarmentColors, GarmentKind } from "@/components/GarmentRender";
import type { PhotoId } from "./photos";

export type Gender = "men" | "women" | "unisex";
export type Category = "Oversized Tees" | "Classic Tees" | "Baby Tees" | "Dresses";
export type GarmentStatus = "live" | "waitlist" | "sold-out";
export type Side = "front" | "back";

/** How a tee's artwork goes on, in words. */
export interface PrintInfo {
  method: string;
  /** where it sits: "Front", "Full back", "Left chest" */
  placements: string[];
  /** one line about the artwork */
  artwork?: string;
}

export interface Garment {
  slug: string;
  name: string;
  color: string;
  price: number;
  compareAt?: number;
  category: Category;
  gender: Gender;
  /** drop chapter */
  drop: 1 | 2;
  status: GarmentStatus;
  /** ordering within the catalogue: higher = newer */
  order: number;
  art: { kind: GarmentKind; colors: GarmentColors };
  frontImage?: PhotoId;
  backImage?: PhotoId;
  photo?: PhotoId;
  /** CSS object-position for `photo` when it's cropped */
  photoFocus?: string;
  gallery?: PhotoId[];
  fabric: string;
  gsm?: number;
  /** printed tees */
  print?: PrintInfo;
  /** made by the partner label (the dresses) */
  partner?: boolean;
  description: string;
  fit: string;
  sizes: string[];
  badge?: "new" | "low-stock" | "sale" | "waitlist";
  stockNote?: string;
}

const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const WOMEN = ["XS", "S", "M", "L", "XL"];

const DIGITAL = "Full-colour digital print";
const JERSEY = "Combed cotton jersey";

export const garments: Garment[] = [
  /* ————————————————— printed tees · RABBLE artwork (mockups on real blanks) ————————————————— */
  {
    slug: "reprint-tee-01",
    name: "Reprint Tee 01",
    color: "White / Cobalt",
    price: 799,
    category: "Classic Tees",
    gender: "unisex",
    drop: 1,
    status: "live",
    order: 30,
    art: { kind: "tee", colors: { body: "#f4f4f1", shade: "#dcdcd6" } },
    frontImage: "tee-reprint-front",
    backImage: "tee-reprint-back",
    fabric: JERSEY,
    gsm: 220,
    print: { method: DIGITAL, placements: ["Left chest", "Full back"], artwork: "A stamp the size of a coaster on the chest. Three letters the size of a billboard on the back." },
    description: "First in the Reprint series. A cobalt stamp on the chest, RBL across the back in letters you can read from the next platform over.",
    fit: "Classic. Regular through the body, true to size.",
    sizes: APPAREL,
    badge: "new",
  },
  {
    slug: "static-tee",
    name: "Static Tee",
    color: "White / Terracotta",
    price: 749,
    category: "Oversized Tees",
    gender: "unisex",
    drop: 1,
    status: "live",
    order: 31,
    art: { kind: "tee", colors: { body: "#f1f1ee", shade: "#d8d8d2" } },
    frontImage: "tee-static-front",
    backImage: "tee-static-back",
    fabric: JERSEY,
    gsm: 240,
    print: { method: DIGITAL, placements: ["Chest", "Full back"], artwork: "The noise motif — a small signal on the chest, the whole broadcast across the back." },
    description: "The tee you reach for without thinking. A strip of static on the chest, the whole broadcast across the back in terracotta.",
    fit: "Oversized. Dropped shoulder and a boxy body — take your usual size.",
    sizes: APPAREL,
    badge: "new",
  },
  {
    slug: "loud-minority-tee",
    name: "Loud Minority Tee",
    color: "Black",
    price: 849,
    category: "Oversized Tees",
    gender: "unisex",
    drop: 1,
    status: "live",
    order: 22,
    art: { kind: "tee", colors: { body: "#161616", shade: "#0a0a0a" } },
    frontImage: "tee-loud-front",
    backImage: "tee-loud-back",
    fabric: JERSEY,
    gsm: 240,
    print: { method: DIGITAL, placements: ["Chest", "Full back"], artwork: "Two words across the shoulders, in alabaster on black." },
    description: "Three letters on the chest, two words across the back. For the many who'd rather not be quiet about it.",
    fit: "Oversized. Dropped shoulder and a boxy body — take your usual size.",
    sizes: APPAREL,
  },
  {
    slug: "low-volume-tee",
    name: "Low Volume Tee",
    color: "Sky Marl",
    price: 699,
    category: "Classic Tees",
    gender: "unisex",
    drop: 1,
    status: "live",
    order: 20,
    art: { kind: "tee", colors: { body: "#a9bdd1", shade: "#8ea3b8" } },
    frontImage: "tee-low-front",
    backImage: "tee-low-back",
    fabric: JERSEY,
    gsm: 180,
    print: { method: DIGITAL, placements: ["Chest", "Upper back"], artwork: "A three-letter whisper on the chest, a two-word statement between the shoulder blades." },
    description: "The quietest thing we make. A whisper on the chest, a statement between the shoulder blades, on soft marl that gets better every wash.",
    fit: "Classic. Regular through the body, true to size.",
    sizes: APPAREL,
  },

  /* ————————————————— printed tees · men ————————————————— */
  {
    slug: "burn-your-problems-tee",
    name: "Burn Your Problems Tee",
    color: "White",
    price: 799,
    category: "Oversized Tees",
    gender: "men",
    drop: 1,
    status: "live",
    order: 28,
    art: { kind: "tee", colors: { body: "#f2f2ef", shade: "#d9d9d3" } },
    photo: "tee-burn",
    photoFocus: "50% 35%",
    fabric: JERSEY,
    gsm: 240,
    print: { method: DIGITAL, placements: ["Full back"], artwork: "BURN YOUR PROBLEMS, big and black across the back." },
    description: "Advice, printed where everyone behind you can take it. A plain front and a loud back.",
    fit: "Oversized. Dropped shoulder and a boxy body — take your usual size.",
    sizes: APPAREL,
    badge: "new",
  },
  {
    slug: "outcast-tee",
    name: "Outcast Tee",
    color: "Maroon",
    price: 749,
    compareAt: 899,
    category: "Classic Tees",
    gender: "men",
    drop: 1,
    status: "live",
    order: 18,
    art: { kind: "tee", colors: { body: "#7a2230", shade: "#5a1823" } },
    photo: "tee-outcast",
    photoFocus: "50% 30%",
    fabric: JERSEY,
    gsm: 220,
    print: { method: DIGITAL, placements: ["Full back"], artwork: "A rider on a white horse under OUTCAST in gold." },
    description: "Maroon cotton with a rider and a word across the back. For the ones who were never going to fit in anyway.",
    fit: "Classic. Regular through the body, true to size.",
    sizes: APPAREL,
    badge: "sale",
  },
  {
    slug: "stay-wild-tee",
    name: "Stay Wild Tee",
    color: "Black",
    price: 799,
    category: "Oversized Tees",
    gender: "men",
    drop: 1,
    status: "live",
    order: 19,
    art: { kind: "tee", colors: { body: "#141414", shade: "#080808" } },
    photo: "tee-stay-wild",
    photoFocus: "45% 45%",
    fabric: JERSEY,
    gsm: 240,
    print: { method: DIGITAL, placements: ["Full back"], artwork: "A skeleton hand throwing a peace sign over STAY WILD." },
    description: "Black, heavy and a little unhinged. A peace sign from a skeleton hand, right between the shoulders.",
    fit: "Oversized. Dropped shoulder and a boxy body — take your usual size.",
    sizes: APPAREL,
  },
  {
    slug: "creative-tee",
    name: "Creative Tee",
    color: "White",
    price: 599,
    category: "Classic Tees",
    gender: "men",
    drop: 1,
    status: "live",
    order: 15,
    art: { kind: "tee", colors: { body: "#f4f4f1", shade: "#dcdcd6" } },
    photo: "tee-creative",
    photoFocus: "50% 40%",
    fabric: JERSEY,
    gsm: 180,
    print: { method: DIGITAL, placements: ["Front"], artwork: "CREATIVE set in an arch across the chest." },
    description: "One word, arched across the chest. A clean white tee for people who make things.",
    fit: "Classic. Regular through the body, true to size.",
    sizes: APPAREL,
  },
  {
    slug: "mandala-tee",
    name: "Mandala Tee",
    color: "White / Oxblood",
    price: 699,
    category: "Classic Tees",
    gender: "men",
    drop: 1,
    status: "live",
    order: 16,
    art: { kind: "tee", colors: { body: "#f2efe9", shade: "#dad6cd" } },
    photo: "tee-mandala",
    photoFocus: "50% 50%",
    fabric: JERSEY,
    gsm: 220,
    print: { method: DIGITAL, placements: ["Front"], artwork: "A square of oxblood geometry, drawn like a temple floor." },
    description: "A square of deep red geometry across the chest — part rangoli, part city map.",
    fit: "Classic. Regular through the body, true to size.",
    sizes: APPAREL,
  },

  /* ————————————————— printed tees · unisex ————————————————— */
  {
    slug: "good-luck-tee",
    name: "Good Luck Tee",
    color: "White / Teal",
    price: 649,
    category: "Oversized Tees",
    gender: "unisex",
    drop: 1,
    status: "live",
    order: 17,
    art: { kind: "tee", colors: { body: "#f4f4f1", shade: "#dcdcd6" } },
    photo: "tee-good-luck",
    photoFocus: "45% 45%",
    fabric: JERSEY,
    gsm: 220,
    print: { method: DIGITAL, placements: ["Front"], artwork: "I always wish you good luck and happiness — in teal script." },
    description: "A kind sentence in teal across the chest. Gift it, or keep it and be the person it describes.",
    fit: "Oversized. Dropped shoulder and a boxy body — take your usual size.",
    sizes: APPAREL,
  },
  {
    slug: "dont-sweat-it-tee",
    name: "Don't Sweat It Tee",
    color: "White",
    price: 649,
    category: "Classic Tees",
    gender: "unisex",
    drop: 1,
    status: "live",
    order: 14,
    art: { kind: "tee", colors: { body: "#eef0f4", shade: "#d3d6de" } },
    photo: "tee-dont-sweat",
    photoFocus: "50% 50%",
    fabric: JERSEY,
    gsm: 180,
    print: { method: DIGITAL, placements: ["Front"], artwork: "A cartoon globe keeping its cool." },
    description: "A cartoon globe with its feet up and a message for everyone running late. Light cotton for the hot months.",
    fit: "Classic. Regular through the body, true to size.",
    sizes: APPAREL,
  },

  /* ————————————————— printed tees · women ————————————————— */
  {
    slug: "precision-tee",
    name: "Precision Tee",
    color: "Rose",
    price: 749,
    category: "Oversized Tees",
    gender: "women",
    drop: 1,
    status: "live",
    order: 29,
    art: { kind: "tee", colors: { body: "#f0a7a8", shade: "#d98f91" } },
    photo: "tee-precision",
    photoFocus: "50% 30%",
    gallery: ["tee-precision-side", "tee-precision-back"],
    fabric: JERSEY,
    gsm: 240,
    print: { method: DIGITAL, placements: ["Front"], artwork: "PRECISION in white across the chest." },
    description: "Rose pink, cut oversized with a contrast white neck, and one word across the chest.",
    fit: "Oversized. Dropped shoulder, sits loose through the body — size down for less slouch.",
    sizes: WOMEN,
    badge: "new",
  },
  {
    slug: "hustle-tee",
    name: "Hustle Tee",
    color: "Ice Blue",
    price: 799,
    category: "Oversized Tees",
    gender: "women",
    drop: 1,
    status: "live",
    order: 24,
    art: { kind: "tee", colors: { body: "#cfe9ec", shade: "#b4d2d6" } },
    photo: "tee-hustle",
    photoFocus: "50% 40%",
    fabric: JERSEY,
    gsm: 220,
    print: { method: DIGITAL, placements: ["Full back"], artwork: "HUSTLE GRIND REPEAT over a stamped grid." },
    description: "Ice blue with the week's plan printed across the back. Wear it to the thing you're nervous about.",
    fit: "Oversized. Dropped shoulder, sits loose through the body — size down for less slouch.",
    sizes: WOMEN,
  },
  {
    slug: "essential-oversized-tee",
    name: "Essential Oversized Tee",
    color: "Black",
    price: 499,
    category: "Oversized Tees",
    gender: "women",
    drop: 1,
    status: "live",
    order: 12,
    art: { kind: "tee", colors: { body: "#161616", shade: "#0a0a0a" } },
    photo: "tee-oversized-black",
    photoFocus: "50% 35%",
    fabric: JERSEY,
    gsm: 240,
    description: "No print, no logo — the black oversized tee everything else gets layered over. Also the blank we print your custom designs on.",
    fit: "Oversized. Long in the body with an elbow-length sleeve — wear it as a tee or a dress.",
    sizes: WOMEN,
  },
  {
    slug: "stripe-baby-tee",
    name: "Stripe Baby Tee",
    color: "Magenta / Black",
    price: 549,
    category: "Baby Tees",
    gender: "women",
    drop: 1,
    status: "live",
    order: 21,
    art: { kind: "tee", colors: { body: "#9c2a62", shade: "#7a1f4c" } },
    photo: "tee-baby-stripe",
    photoFocus: "50% 30%",
    fabric: "Stretch cotton rib",
    description: "A fitted, cropped baby tee in magenta and black stripes. High-waist jeans, done.",
    fit: "Baby tee. Fitted and cropped to sit at the waistband — true to size.",
    sizes: WOMEN,
  },

  /* ————————————————— dresses · partner label ————————————————— */
  {
    slug: "marigold-kurta-dress",
    name: "Marigold Kurta Dress",
    color: "Marigold",
    price: 999,
    category: "Dresses",
    gender: "women",
    drop: 1,
    status: "live",
    order: 27,
    art: { kind: "dress", colors: { body: "#e8b21f", shade: "#c9960f" } },
    frontImage: "dress-marigold",
    fabric: "Printed cotton",
    partner: true,
    description: "Marigold cotton in three tiers, with an embroidered yoke and bell sleeves. Festival-ready, office-possible.",
    fit: "Relaxed and tiered. Falls just below the knee.",
    sizes: WOMEN,
    badge: "new",
  },
  {
    slug: "terracotta-shirt-dress",
    name: "Terracotta Shirt Dress",
    color: "Terracotta",
    price: 949,
    category: "Dresses",
    gender: "women",
    drop: 1,
    status: "live",
    order: 26,
    art: { kind: "dress", colors: { body: "#c8644e", shade: "#a84f3c" } },
    photo: "dress-terracotta",
    photoFocus: "50% 30%",
    gallery: ["dress-terracotta-back"],
    fabric: "Cotton twill",
    partner: true,
    description: "A belted shirt dress in warm terracotta, with patch pockets and a collar that stays crisp.",
    fit: "Regular with a tie belt. Knee length.",
    sizes: WOMEN,
  },
  {
    slug: "red-floral-sundress",
    name: "Red Floral Sundress",
    color: "Red Floral",
    price: 799,
    category: "Dresses",
    gender: "women",
    drop: 1,
    status: "live",
    order: 25,
    art: { kind: "dress", colors: { body: "#d63a2f", shade: "#b02e25" } },
    photo: "dress-red-floral",
    photoFocus: "50% 35%",
    fabric: "Viscose",
    partner: true,
    description: "Small white flowers on red, thin straps and a swingy hem. The dress for the hottest week of the year.",
    fit: "Relaxed. Falls just above the knee.",
    sizes: WOMEN,
  },
  {
    slug: "linen-rope-dress",
    name: "Linen Rope Dress",
    color: "Off-white",
    price: 899,
    category: "Dresses",
    gender: "women",
    drop: 1,
    status: "live",
    order: 13,
    art: { kind: "dress", colors: { body: "#f1eee6", shade: "#dbd6ca" } },
    photo: "dress-linen",
    photoFocus: "50% 30%",
    fabric: "Linen blend",
    partner: true,
    description: "Off-white linen with cap sleeves and a rope belt. Breathes in the heat, creases like it means it.",
    fit: "Relaxed with a rope belt. Above the knee.",
    sizes: WOMEN,
  },
  {
    slug: "denim-off-shoulder-dress",
    name: "Denim Off-Shoulder Dress",
    color: "Light Denim",
    price: 899,
    category: "Dresses",
    gender: "women",
    drop: 1,
    status: "live",
    order: 11,
    art: { kind: "dress", colors: { body: "#8fb0cf", shade: "#7594b3" } },
    photo: "dress-denim",
    photoFocus: "50% 25%",
    fabric: "Soft cotton denim",
    partner: true,
    description: "Washed light denim with a ruffled off-shoulder neckline. Easy, a little bit 2004, entirely right.",
    fit: "Relaxed. Knee length.",
    sizes: WOMEN,
  },
  {
    slug: "polka-wrap-dress",
    name: "Polka Wrap Dress",
    color: "White / Navy Dot",
    price: 849,
    category: "Dresses",
    gender: "women",
    drop: 1,
    status: "live",
    order: 10,
    art: { kind: "dress", colors: { body: "#f2f2f4", shade: "#d5d6dc" } },
    photo: "dress-polka",
    photoFocus: "50% 30%",
    fabric: "Viscose crepe",
    partner: true,
    description: "A wrap dress in white with navy dots, short sleeves and a V that ties at the waist.",
    fit: "Wrap. Adjustable at the waist, falls below the knee.",
    sizes: WOMEN,
  },

  /* ————————————————— Drop 02 · waitlist ————————————————— */
  {
    slug: "doodle-tee",
    name: "Doodle Tee",
    color: "White / Black",
    price: 899,
    category: "Classic Tees",
    gender: "men",
    drop: 2,
    status: "waitlist",
    order: 40,
    art: { kind: "tee", colors: { body: "#ededea", shade: "#d3d3cd" } },
    photo: "tee-doodle",
    photoFocus: "50% 40%",
    fabric: JERSEY,
    gsm: 220,
    print: { method: DIGITAL, placements: ["All-over"], artwork: "Hundreds of tiny drawings, edge to edge." },
    description: "Every inch drawn on, in black on white, edge to edge. The busiest tee we've ever printed.",
    fit: "Classic. Regular through the body, true to size.",
    sizes: APPAREL,
    badge: "waitlist",
  },
  {
    slug: "camera-crew-tee",
    name: "Camera Crew Tee",
    color: "Black",
    price: 749,
    category: "Oversized Tees",
    gender: "women",
    drop: 2,
    status: "waitlist",
    order: 41,
    art: { kind: "tee", colors: { body: "#161616", shade: "#0a0a0a" } },
    photo: "tee-camera-crew",
    photoFocus: "50% 40%",
    fabric: JERSEY,
    gsm: 240,
    print: { method: DIGITAL, placements: ["Full back"], artwork: "CAMERA CREW in tall sage letters across the back." },
    description: "For everyone who's always behind the lens. Two words in sage across the back of a heavy black tee.",
    fit: "Oversized. Dropped shoulder, sits loose through the body — size down for less slouch.",
    sizes: WOMEN,
    badge: "waitlist",
  },
  {
    slug: "green-tiered-maxi",
    name: "Green Tiered Maxi",
    color: "Leaf Green",
    price: 999,
    category: "Dresses",
    gender: "women",
    drop: 2,
    status: "waitlist",
    order: 42,
    art: { kind: "dress", colors: { body: "#5fae4e", shade: "#4a913c" } },
    photo: "dress-green-maxi",
    photoFocus: "50% 30%",
    fabric: "Cotton voile",
    partner: true,
    description: "A full-length tiered maxi in leaf green, with three-quarter sleeves and a V-neck. Moves when you do.",
    fit: "Relaxed and tiered. Ankle length.",
    sizes: WOMEN,
    badge: "waitlist",
  },
];

export const categories: Category[] = ["Oversized Tees", "Classic Tees", "Baby Tees", "Dresses"];

/** URL form of a category ("Oversized Tees" → "oversized-tees"), read by `?category=` on collection pages */
export function categorySlug(category: Category): string {
  return category
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/\s+/g, "-");
}

export function getGarment(slug: string): Garment | undefined {
  return garments.find((g) => g.slug === slug);
}

/** a collection's pieces: its own and the unisex ones */
export function byGender(gender: "men" | "women"): Garment[] {
  return garments.filter((g) => g.gender === gender || g.gender === "unisex");
}

export function genderLabel(garment: Garment): "Men" | "Women" | "Unisex" {
  return garment.gender === "women" ? "Women" : garment.gender === "men" ? "Men" : "Unisex";
}

/** where "back to the collection" goes for a piece */
export function collectionHref(garment: Garment): string {
  return garment.gender === "women" ? "/women" : garment.gender === "men" ? "/men" : "/new-arrivals";
}

export function byDrop(drop: 1 | 2): Garment[] {
  return garments.filter((g) => g.drop === drop);
}

export function liveGarments(): Garment[] {
  return garments.filter((g) => g.status === "live");
}

export function waitlistGarments(): Garment[] {
  return garments.filter((g) => g.status === "waitlist");
}

export function newArrivals(): Garment[] {
  return [...garments].sort((a, b) => b.order - a.order);
}

/** "Runs in the same crowd": same category first, then same gender. */
export function related(garment: Garment, count = 4): Garment[] {
  const pool = garments.filter((g) => g.slug !== garment.slug);
  const sameCat = pool.filter((g) => g.category === garment.category);
  const sameGender = pool.filter((g) => g.category !== garment.category && (g.gender === garment.gender || g.gender === "unisex"));
  return [...sameCat, ...sameGender].slice(0, count);
}

/**
 * Every colourway of a piece: catalogue entries that share its name, this one included,
 * in catalogue order. A piece with one colourway returns a single entry.
 */
export function colorways(garment: Garment): Garment[] {
  return garments.filter((g) => g.name === garment.name);
}

/** A piece photographed only as a full frame (no cutout): cards and stages fill with the photo. */
export function isFramed(garment: Garment): boolean {
  return !garment.frontImage && Boolean(garment.photo);
}

/** The few facts a shopper reads first, drawn from the catalogue. */
export function keySpecs(garment: Garment): { label: string; value: string; note?: string }[] {
  // "Oversized. Dropped shoulder…" → "Oversized"; the full fit note stays on the product page
  const fit = garment.fit.split(/[.,]/)[0].trim();
  const sizes = `${garment.sizes[0]}–${garment.sizes[garment.sizes.length - 1]}`;
  const specs = [
    { label: "Fit", value: fit },
    { label: "Fabric", value: garment.gsm ? `${garment.gsm} GSM` : garment.fabric, note: garment.gsm ? garment.fabric : undefined },
  ];
  if (garment.print) specs.push({ label: "Print", value: garment.print.placements.join(" & "), note: garment.print.method });
  else specs.push({ label: "Colour", value: garment.color, note: undefined });
  specs.push({ label: "Sizes", value: sizes, note: garment.partner ? "From our partner label" : undefined });
  return specs;
}

export function hasSide(garment: Garment, side: Side): boolean {
  return side === "front" ? true : Boolean(garment.backImage);
}

const BADGE_LABEL: Record<Exclude<NonNullable<Garment["badge"]>, "sale">, string> = {
  new: "New",
  "low-stock": "Low stock",
  waitlist: "Drop 02",
};

/** The hang-tag copy for a garment's badge: its stock note if it has one; sales show their real discount. */
export function badgeLabel(garment: Garment): string | undefined {
  if (!garment.badge) return undefined;
  if (garment.stockNote) return garment.stockNote;
  if (garment.badge === "sale") return garment.compareAt ? `−${Math.round((1 - garment.price / garment.compareAt) * 100)}%` : "Sale";
  return BADGE_LABEL[garment.badge];
}

export function formatINR(value: number): string {
  return "₹" + value.toLocaleString("en-IN");
}

export const SIZE_GUIDE = [
  { size: "XS", chest: "86–91", waist: "71–76", length: "66" },
  { size: "S", chest: "91–96", waist: "76–81", length: "68" },
  { size: "M", chest: "96–101", waist: "81–86", length: "70" },
  { size: "L", chest: "101–109", waist: "86–94", length: "72" },
  { size: "XL", chest: "109–117", waist: "94–102", length: "74" },
  { size: "XXL", chest: "117–125", waist: "102–110", length: "76" },
];
