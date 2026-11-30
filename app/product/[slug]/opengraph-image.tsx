import { join } from "node:path";
import sharp from "sharp";
import { ogImage, OG_SIZE } from "@/lib/og";
import { formatINR, garments, getGarment } from "@/content/garments";
import { photo, type PhotoId } from "@/content/photos";

export const alt = "RABBLE garment";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return garments.map((g) => ({ slug: g.slug }));
}

/** The piece's own photo as a PNG data URL (satori can't read WebP). */
async function picture(id: PhotoId, width: number, height: number, fit: "contain" | "cover") {
  const png = await sharp(join(process.cwd(), "public", photo(id).src))
    .resize(width, height, { fit, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGarment(slug);
  if (!g) {
    return ogImage({ kicker: "RABBLE", title: "Lost the crowd.", meta: "404" });
  }
  const waitlist = g.status === "waitlist";
  const id = g.frontImage ?? g.photo;
  const framed = !g.frontImage;
  const src = id ? await picture(id, 340, 440, framed ? "cover" : "contain") : undefined;

  return ogImage({
    kicker: waitlist ? "Drop 02 — waitlist" : "Drop 01 — live",
    title: g.name,
    note: g.color,
    meta: `${formatINR(g.price)} · ${g.category} · ${g.gender === "women" ? "Women" : "Men"}`,
    tone: waitlist ? "dark" : "light",
    art: src ? (
      // eslint-disable-next-line @next/next/no-img-element -- satori renders plain <img>
      <img src={src} width={340} height={440} alt="" style={{ borderRadius: framed ? 18 : 0, objectFit: framed ? "cover" : "contain" }} />
    ) : (
      <div style={{ display: "flex", width: 300, height: 380, borderRadius: 24, background: g.art.colors.body }} />
    ),
  });
}
