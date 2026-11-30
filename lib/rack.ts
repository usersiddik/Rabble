import { badgeLabel, garments, getGarment, type Garment } from "@/content/garments";
import type { TagTone } from "@/components/GarmentRender";

/**
 * The hero rack lineups: catalogue pieces in rail order, one lineup per filter
 * (All · Men · Women). Only live pieces with a cutout photo can hang — the rail is
 * photographic. Colours, prices and the caption line all come from `content/garments.ts`.
 */
export interface RackPiece {
  garment: Garment;
  /** neck-tag copy; defaults to the garment's badge */
  tag?: string;
  tagTone: TagTone;
  /** short fit + fabric line shown under the active garment */
  spec: string;
}

export type RackFilter = "all" | "men" | "women";

export interface RackLineup {
  pieces: RackPiece[];
  /** index of the piece the rack opens on */
  start: number;
}

/** "Oversized fit · 240 GSM cotton jersey" — from the piece's own fit and fabric */
function specLine(g: Garment): string {
  const fit = g.fit.split(/[.,]/)[0].trim();
  return [fit.includes("fit") ? fit : `${fit} fit`, g.gsm ? `${g.gsm} GSM ${g.fabric.toLowerCase()}` : g.fabric].join(" · ");
}

/** a piece can hang if it is on sale and has a cutout to hang */
const hangs = (g: Garment | undefined): g is Garment => Boolean(g && g.status === "live" && g.frontImage);

/**
 * Rail order per filter: lead pieces in the middle, the rest around them.
 * `start` is the piece the rail opens on. Slugs that can't hang are skipped,
 * and any live cutout piece not listed joins the end, so a new piece is never missing.
 */
const LINEUPS: Record<RackFilter, { slugs: string[]; start: string }> = {
  all: { slugs: ["low-volume-tee", "reprint-tee-01", "marigold-kurta-dress", "static-tee", "loud-minority-tee"], start: "reprint-tee-01" },
  men: { slugs: ["low-volume-tee", "reprint-tee-01", "static-tee", "loud-minority-tee"], start: "reprint-tee-01" },
  women: { slugs: ["static-tee", "marigold-kurta-dress", "low-volume-tee", "loud-minority-tee"], start: "marigold-kurta-dress" },
};

function lineup(filter: RackFilter): RackLineup {
  const { slugs, start } = LINEUPS[filter];
  const fits = (g: Garment) => filter === "all" || g.gender === filter || g.gender === "unisex";
  const listed = slugs.map(getGarment).filter(hangs).filter(fits);
  const rest = garments.filter((g) => hangs(g) && fits(g) && !listed.includes(g));
  const list = [...listed, ...rest];
  const pieces = list.map((garment) => ({
    garment,
    spec: specLine(garment),
    tag: badgeLabel(garment),
    tagTone: (garment.badge === "new" ? "terracotta" : garment.badge === "waitlist" ? "cobalt" : "carbon") as TagTone,
  }));
  const at = list.findIndex((g) => g.slug === start);
  return { pieces, start: at >= 0 ? at : Math.floor((list.length - 1) / 2) };
}

export const RACKS: Record<RackFilter, RackLineup> = {
  all: lineup("all"),
  men: lineup("men"),
  women: lineup("women"),
};
