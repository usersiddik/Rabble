import Image from "next/image";
import { photo, type PhotoId } from "@/content/photos";

interface PhotoProps {
  id: PhotoId;
  className?: string;
  /** fill the positioned parent and crop to it (editorial frames); otherwise keep the photo's own ratio */
  fill?: boolean;
  /** focal point for cropped frames, CSS object-position */
  position?: string;
  sizes?: string;
  priority?: boolean;
  /** decorative next to its own caption: pass "" */
  alt?: string;
}

/** One image from the photo set, sized and credited by its manifest entry. */
export default function Photo({ id, className = "", fill = false, position, sizes = "100vw", priority = false, alt }: PhotoProps) {
  const p = photo(id);
  const label = alt ?? p.alt;
  if (fill) {
    return <Image src={p.src} alt={label} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} style={position ? { objectPosition: position } : undefined} />;
  }
  return <Image src={p.src} alt={label} width={p.width} height={p.height} sizes={sizes} priority={priority} className={className} />;
}
