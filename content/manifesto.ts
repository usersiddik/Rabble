import type { PhotoId } from "./photos";

/**
 * /about — the editorial long-form. Sections render in order.
 */

export interface ManifestoSection {
  id: string;
  kicker: string;
  title: string;
  /** paragraphs; **bold** is supported via <strong> in the renderer */
  body: string[];
  pullQuote?: string;
  /** garments to illustrate the section, by slug */
  pieces?: string[];
  /** editorial photographs to illustrate the section (used instead of `pieces` when set) */
  photos?: PhotoId[];
  tone?: "light" | "dark";
}

export const manifesto = {
  kicker: "The manifesto",
  title: "Noise you can wear.",
  lede: "Rabble, noun. A noisy crowd. The unruly many. Dictionaries mean it as an insult. We took it as a brief.",
  opening: [
    "We make clothes for people who show up in numbers — to courtyards, weddings, protests, basement gigs and 2 a.m. chai runs.",
    "No logos shouting over your face. No beige minimalism pretending to be a personality. No ₹40,000 hoodies.",
    "Heavyweight fabric, honest cuts, colours that commit. Printed in small runs, because scarcity should be real, not marketing.",
  ],
};

export const sections: ManifestoSection[] = [
  {
    id: "why-print",
    kicker: "01 — Why print",
    title: "Say something. Then make it last.",
    body: [
      "Most printed clothing is designed for a mirror: one graphic, dead centre, calibrated for a selfie and gone by wash ten. We'd rather make fewer pieces that still look right in year three.",
      "So every Rabble print is drawn for its garment — where it sits, how big, which ink. A mark on the chest, a full print across the shoulders, sometimes both. **The artwork decides, not a template.**",
      "Then we print it ourselves, in Bengaluru, on cotton that's worth printing on — and if you've got something to say, we'll print yours too.",
    ],
    pullQuote: "The artwork decides, not a template.",
    pieces: ["reprint-tee-01", "static-tee"],
    photos: ["printing-proof", "printing-heat"],
  },
  {
    id: "boutique",
    kicker: "02 — Why boutique",
    title: "Small enough to mean it.",
    body: [
      "We release in small drops. Not because small is a brand strategy, but because it's the honest limit of doing it properly: our own press in Bengaluru, a proof checked by eye for every design.",
      "Small also means quick. A design can go from sketch to shelf in days, and a bad one can be pulled just as fast. That's not a countdown gimmick. It's what happens when you don't own a warehouse.",
      "Boutique also means you can reach us. The person answering WhatsApp has handled the garment you're asking about.",
    ],
    pullQuote: "Small enough to mean it. Quick enough to keep up.",
    pieces: ["loud-minority-tee", "low-volume-tee"],
    photos: ["crowd-friends", "printing-press"],
    tone: "dark",
  },
  {
    id: "india-first",
    kicker: "03 — India first",
    title: "Built for this weather. Priced for this wallet.",
    body: [
      "Designed and printed in India, for Indian summers, monsoon commutes and air-conditioned offices that run two degrees too cold. Cotton tees that breathe, and dresses cut for the heat.",
      "**UPI, cards, netbanking or cash at the door.** Pan-India shipping from Bengaluru to every pincode India Post reaches — metros in two to four days, everywhere else in four to seven. Free over ₹1,999.",
      "Prices are inclusive of GST, and they're the same whether you're in Indiranagar or Imphal.",
    ],
    pullQuote: "The same price in Indiranagar and Imphal.",
    pieces: ["marigold-kurta-dress", "precision-tee"],
    photos: ["women-3", "men-cover"],
  },
];

export const founderNote = {
  kicker: "A note from the founder",
  body: [
    "I started Rabble because every tee I loved either faded by the tenth wash or looked like everyone else's. I wanted clothes with something to say, made well enough to keep saying it.",
    "We're small. A few of us, one press, and strong opinions about where a print should sit. We'd rather make ten things properly than a hundred things that end up in a sale bin.",
    "If you're reading this before Drop 02 lands: thank you for finding us early. Join the waitlist, tell someone loud, and wear it like you mean it.",
  ],
  signature: "Sid, founder",
  location: "Bengaluru, November 2026",
};

export const facts = [
  { title: "Small drops", body: "New designs in small batches. Printed in Bengaluru." },
  { title: "Men & women", body: "Tees cut for both, and dresses for her." },
  { title: "India first", body: "UPI, COD, pan-India shipping. Prices inclusive of GST." },
  { title: "Your art too", body: "Custom tees from one piece up. Proof before print." },
];
