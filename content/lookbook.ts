import type { PhotoId } from "./photos";

/**
 * /lookbook — editorial layouts until shoots exist.
 * Each block is mood / texture / typography led, and captions link to placeholder pieces.
 * When photography lands, add `image` to a block and the renderer prefers it.
 */

export type LookbookBlock =
  | {
      /** an editorial photograph from the photo set; `slug` links it to a piece when it shows one */
      type: "photo";
      photo: PhotoId;
      caption: string;
      ratio: "3/4" | "4/5" | "1/1" | "16/9" | "2/3";
      span?: 1 | 2;
      parallax?: number;
      position?: string;
      slug?: string;
    }
  | {
      type: "garment";
      slug: string;
      side: "front" | "back";
      caption: string;
      /** aspect ratio as w/h */
      ratio: "3/4" | "4/5" | "1/1" | "16/9" | "2/3";
      backdrop: "light" | "dark" | "terracotta" | "cobalt";
      span?: 1 | 2;
      parallax?: number;
      image?: string;
    }
  | {
      type: "type";
      lines: string[];
      note?: string;
      tone: "light" | "dark" | "terracotta" | "cobalt";
      ratio: "1/1" | "16/9" | "4/5" | "2/3";
      span?: 1 | 2;
      parallax?: number;
    }
  | {
      type: "texture";
      texture: "bars" | "grain" | "halftone";
      label: string;
      tone: "light" | "dark" | "terracotta" | "cobalt";
      ratio: "1/1" | "4/5" | "2/3" | "16/9";
      span?: 1 | 2;
      parallax?: number;
    }
  | {
      type: "caption";
      kicker: string;
      body: string;
      slug?: string;
    };

export interface LookbookChapter {
  id: string;
  number: string;
  title: string;
  intro: string;
  blocks: LookbookBlock[];
}

export const lookbook: LookbookChapter[] = [
  {
    id: "signal",
    number: "I",
    title: "Signal",
    intro: "Drop 01, seen the way it will be seen — mostly from behind.",
    blocks: [
      { type: "photo", photo: "tee-burn", slug: "burn-your-problems-tee", caption: "Burn Your Problems Tee — the back", ratio: "16/9", span: 2, parallax: 0.1, position: "50% 35%" },
      { type: "type", lines: ["Front", "says", "hello."], tone: "terracotta", ratio: "4/5", parallax: -0.06 },
      { type: "garment", slug: "reprint-tee-01", side: "back", caption: "Reprint Tee 01 — three letters, one billboard", ratio: "4/5", backdrop: "light", parallax: 0.08 },
      { type: "caption", kicker: "On the Reprint series", body: "A stamp the size of a coaster on the chest. Three letters the size of a billboard on the back. Printed on our own press, a few at a time.", slug: "reprint-tee-01" },
      { type: "photo", photo: "tee-hustle", slug: "hustle-tee", caption: "Hustle Tee — the week, printed", ratio: "2/3", parallax: 0.06, position: "50% 40%" },
      { type: "photo", photo: "tee-outcast", slug: "outcast-tee", caption: "Outcast Tee", ratio: "2/3", parallax: -0.04, position: "50% 30%" },
      { type: "texture", texture: "bars", label: "Static — the house motif", tone: "dark", ratio: "16/9", span: 2, parallax: 0.05 },
    ],
  },
  {
    id: "volume",
    number: "II",
    title: "Volume",
    intro: "Colour that commits. Marigold, terracotta, rose — nothing that apologises.",
    blocks: [
      { type: "photo", photo: "lb-saree", caption: "Golden hour", ratio: "4/5", parallax: 0.09, position: "50% 30%" },
      { type: "photo", photo: "dress-terracotta", slug: "terracotta-shirt-dress", caption: "Terracotta Shirt Dress", ratio: "4/5", parallax: -0.05, position: "50% 30%" },
      { type: "type", lines: ["Quiet", "is also", "a choice."], note: "Just not ours.", tone: "dark", ratio: "16/9", span: 2, parallax: 0.04 },
      { type: "photo", photo: "tee-precision", slug: "precision-tee", caption: "Precision Tee — rose, oversized", ratio: "3/4", parallax: 0.08, position: "50% 30%" },
      { type: "photo", photo: "women-lead", caption: "Print on print", ratio: "3/4", parallax: -0.06, position: "50% 35%" },
      { type: "texture", texture: "halftone", label: "Terracotta, 40% coverage", tone: "terracotta", ratio: "1/1", parallax: -0.07 },
      { type: "caption", kicker: "On the dresses", body: "Our partner label cuts for the heat: cotton, linen and viscose, tiers and wraps, colour you can see from across the road.", slug: "marigold-kurta-dress" },
    ],
  },
  {
    id: "crowd",
    number: "III",
    title: "The crowd",
    intro: "A rabble is just a crowd with a point of view. Here's ours.",
    blocks: [
      { type: "photo", photo: "crowd-street", caption: "Saturday, nowhere in particular", ratio: "16/9", span: 2, parallax: 0.12, position: "50% 45%" },
      { type: "photo", photo: "showcase-men", caption: "White tee, red wall", ratio: "4/5", parallax: 0.08, position: "50% 30%" },
      { type: "photo", photo: "lb-smile", caption: "Oversized, under-thought", ratio: "4/5", parallax: -0.05, position: "50% 30%" },
      { type: "caption", kicker: "Next", body: "Drop 02 — Feedback — lands 12 December: an all-over Doodle Tee, a Camera Crew tee for her and a green tiered maxi. The waitlist gets the link an hour early." },
      { type: "photo", photo: "crowd-friends", caption: "Three of the crowd", ratio: "4/5", parallax: 0.06, position: "50% 40%" },
    ],
  },
];
