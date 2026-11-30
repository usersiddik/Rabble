/**
 * Site-wide brand facts and copy. Components read from here — never hardcode.
 */

export const site = {
  name: "RABBLE",
  tagline: "Noise you can wear",
  description:
    "RABBLE is a printed apparel label from Bengaluru: graphic tees for men and women, dresses for women, and custom prints on request. Small drops, designed in India for the loud majority.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rabble.in",
  locale: "en_IN",
  founded: 2026,
  city: "Bengaluru",
  email: "hello@rabble.in",
  instagram: { handle: "@rabble.in", url: "https://instagram.com/rabble.in" },
  whatsapp: { display: "+91 98765 43210", url: "https://wa.me/919876543210" },
  /** placeholder until registration completes */
  gstin: "29AAAAA0000A1Z5",
  legalName: "Rabble Apparel LLP",
  address: "Studio 4, 2nd Floor, Indiranagar, Bengaluru 560038, Karnataka, India",
  freeShippingOver: 1999,
  returnsWindowDays: 14,
  deliveryMetroDays: "2–4",
  deliveryRestDays: "4–7",
  payments: ["UPI", "Cards", "Netbanking", "COD"] as const,
} as const;

export const ticker = [
  "Drop 01 is live",
  "Graphic tees — men & women",
  "Dresses for her",
  "Custom tees — your art, our press",
  "UPI · Cards · COD",
  "Free shipping over ₹1,999",
  "Designed in India",
];

export const nav = {
  /** the header's direct links; "Collections" sits between them as a panel */
  primary: [
    { href: "/men", label: "Men" },
    { href: "/women", label: "Women" },
  ],
  drop: { href: "/drop", label: "Drop 02" },
  custom: { href: "/custom", label: "Custom" },
  /** the Collections panel (desktop) and the lower half of the mobile menu */
  collections: [
    { href: "/new-arrivals", label: "New arrivals", note: "Everything, newest first" },
    { href: "/new-arrivals#chapter-1", label: "Drop 01 — Signal", note: "Live now" },
    { href: "/drop", label: "Drop 02 — Feedback", note: "Waitlist open" },
    { href: "/custom", label: "Custom tees", note: "Your art, printed" },
  ],
  story: [
    { href: "/lookbook", label: "Lookbook" },
    { href: "/about", label: "The manifesto" },
  ],
  help: [
    { href: "/shipping-returns", label: "Shipping & returns" },
    { href: "/size-help", label: "Size help" },
    { href: "/exchanges", label: "Exchanges" },
    { href: "/faq", label: "FAQ" },
  ],
} as const;

export const footerColumns = [
  {
    title: "Shop",
    links: [
      { label: "Men", href: "/men" },
      { label: "Women", href: "/women" },
      { label: "New arrivals", href: "/new-arrivals" },
      { label: "Drop 02 — waitlist", href: "/drop" },
      { label: "Custom tees", href: "/custom" },
      { label: "Your bag", href: "/bag" },
    ],
  },
  {
    title: "Brand",
    links: [
      { label: "The manifesto", href: "/about" },
      { label: "Lookbook", href: "/lookbook" },
      { label: "Style guide", href: "/brand" },
      { label: "Instagram", href: "https://instagram.com/rabble.in" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping & returns", href: "/shipping-returns" },
      { label: "Exchanges", href: "/exchanges" },
      { label: "Size help", href: "/size-help" },
      { label: "FAQ", href: "/faq" },
      { label: "WhatsApp us", href: "https://wa.me/919876543210" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
] as const;

/** One brand voice, two registers. Used by /brand to show the rule, and by copywriters to keep it. */
export const voice = {
  prints: {
    name: "Punchy",
    rule: "Short. Declarative. A little cocky. Three to eight words, no adjectives that don't earn their keep.",
    examples: ["Noise you can wear.", "Made once. Worn loud.", "One run. Then it's gone."],
  },
  boutique: {
    name: "Editorial",
    rule: "Longer sentences, specific nouns, numbers where they matter. Warm, not precious. Never 'curated'.",
    examples: [
      "Every piece is printed in a single run of a few hundred. When the ink is used up, the artwork is retired.",
      "We ship from Bengaluru to every pincode India Post reaches. UPI, cards, or cash at the door.",
    ],
  },
} as const;
