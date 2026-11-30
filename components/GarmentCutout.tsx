import Image from "next/image";
import GarmentRender, { type GarmentRenderProps, type GarmentView, type TagTone } from "./GarmentRender";
import { photo, type PhotoId } from "@/content/photos";
import type { Garment, Side } from "@/content/garments";

/**
 * One garment, one side.
 *
 * - A **cutout** (`frontImage` / `backImage`): hangs from the drawn hanger, or stands
 *   on its own when `hanger` is off. This is what the rack, the stages and the cards use.
 * - No cutout for that side: the procedural studio render (<GarmentRender />) stands in.
 *
 * Pieces photographed only as a full frame (`photo`, e.g. a dress on a model) are laid out
 * by the caller with <GarmentFrame />, because a frame fills its box where a cutout floats in it.
 */

interface GarmentCutoutProps {
  garment: Garment;
  side?: Side | "side";
  hanger?: boolean;
  tag?: string;
  tagTone?: TagTone;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** accessible name; defaults to "<name> in <colour> — <side>" */
  alt?: string;
}

/** Catalogue garment → <GarmentRender /> props for one view (colours and kind; drawn prints are for the style guide). */
export function renderProps(garment: Garment, view: GarmentView): GarmentRenderProps {
  const { art } = garment;
  return { kind: art.kind, view, body: art.colors.body, shade: art.colors.shade, detail: art.colors.detail };
}

/** The cutout for a view, if the catalogue has one. */
export function cutoutFor(garment: Garment, view: GarmentView): PhotoId | undefined {
  return view === "front" ? garment.frontImage : view === "back" ? garment.backImage : undefined;
}

/** Whether the cutout for a view was photographed on its own hanger. */
export function ownHangerFor(garment: Garment, view: GarmentView): boolean {
  const id = cutoutFor(garment, view);
  return id ? photo(id).hanger : false;
}

/** The cutout's URL for a view (the rack draws it inside its own SVG). */
export function photoFor(garment: Garment, view: GarmentView): string | undefined {
  const id = cutoutFor(garment, view);
  return id ? photo(id).src : undefined;
}

export default function GarmentCutout({
  garment,
  side = "front",
  hanger = true,
  tag,
  tagTone = "carbon",
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  alt,
}: GarmentCutoutProps) {
  const view: GarmentView = side === "side" ? "side" : side;
  const id = cutoutFor(garment, view);
  const label = alt ?? `${garment.name} in ${garment.color} — ${side}`;

  if (id && !hanger) {
    const p = photo(id);
    return <Image src={p.src} alt={label} width={p.width} height={p.height} sizes={sizes} priority={priority} className={`object-contain ${className}`} />;
  }

  return (
    <GarmentRender
      {...renderProps(garment, view)}
      image={id ? photo(id).src : undefined}
      ownHanger={id ? photo(id).hanger : false}
      hanger={hanger}
      tag={tag}
      tagTone={tagTone}
      title={label || undefined}
      className={className}
    />
  );
}

/** A full-frame photograph of the piece (on a model, styled), cropped to fill its positioned parent. */
export function GarmentFrame({ garment, className = "", sizes = "(min-width: 1024px) 25vw, 50vw", priority = false, alt }: { garment: Garment; className?: string; sizes?: string; priority?: boolean; alt?: string }) {
  if (!garment.photo) return null;
  const p = photo(garment.photo);
  return <Image src={p.src} alt={alt ?? `${garment.name} in ${garment.color}`} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} style={garment.photoFocus ? { objectPosition: garment.photoFocus } : undefined} />;
}

/**
 * A small square-ish thumbnail for lists (bag, search): the photograph cropped to the box when
 * the piece is framed, otherwise the cutout (or render) standing in it. The parent is positioned.
 */
export function GarmentThumb({ garment, sizes = "96px" }: { garment: Garment; sizes?: string }) {
  if (!garment.frontImage && garment.photo) return <GarmentFrame garment={garment} sizes={sizes} alt="" />;
  return (
    <span className="absolute inset-1.5 flex items-center justify-center">
      <GarmentCutout garment={garment} side="front" hanger={false} sizes={sizes} alt="" className="max-h-full w-auto max-w-full" />
    </span>
  );
}
