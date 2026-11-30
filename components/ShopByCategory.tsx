import Link from "next/link";
import { GarmentThumb } from "./GarmentCutout";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { categories, categorySlug, liveGarments, waitlistGarments, type Garment } from "@/content/garments";
import { nextDrop } from "@/content/drops";
import type { PhotoId } from "@/content/photos";

/** one row per gender × category with something on the rail, women's dresses first among hers */
function rows() {
  const live = liveGarments();
  const out: { gender: "men" | "women"; category: (typeof categories)[number]; items: Garment[] }[] = [];
  for (const gender of ["men", "women"] as const) {
    const order = gender === "women" ? ["Dresses", ...categories.filter((c) => c !== "Dresses")] : categories;
    for (const category of order) {
      const items = live.filter((g) => (g.gender === gender || g.gender === "unisex") && g.category === category);
      if (items.length) out.push({ gender, category: category as (typeof categories)[number], items });
    }
  }
  return out;
}

interface RowProps {
  href: string;
  /** the piece shown beside the row, or an editorial photo */
  garment?: Garment;
  picture?: PhotoId;
  kicker: string;
  title: string;
  meta: string;
  index: number;
  accent?: "cobalt";
}

function Row({ href, garment, picture, kicker, title, meta, index, accent }: RowProps) {
  const thumb = garment ? <GarmentThumb garment={garment} sizes="96px" /> : picture ? <Photo id={picture} fill sizes="96px" alt="" /> : null;
  return (
    <li className="border-b hairline">
      <Link href={href} className="group relative grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-4 py-4 md:grid-cols-[3rem_minmax(0,1fr)_auto_7rem] md:gap-8 md:py-6">
        {/* phones: the piece sits at the start of the row; desktop: the index number does */}
        <span className="studio relative block h-20 w-16 overflow-hidden md:hidden">{thumb}</span>
        <span className="label tabular hidden text-steel-deep md:block">{String(index).padStart(2, "0")}</span>

        <span className="min-w-0 transition-transform duration-500 ease-[var(--ease-out)] md:group-hover:translate-x-3">
          <span className={`label block ${accent === "cobalt" ? "text-cobalt" : "text-steel-deep"}`}>{kicker}</span>
          <span className="display mt-1 block text-[1.6rem] transition-colors group-hover:text-terracotta sm:text-4xl lg:text-[3.25rem]">{title}</span>
        </span>

        <span className="label flex items-center gap-3 text-steel-deep">
          <span className="hidden sm:inline">{meta}</span>
          <span aria-hidden className="flex size-9 items-center justify-center rounded-full border border-carbon/15 text-carbon transition-colors group-hover:border-carbon group-hover:bg-carbon group-hover:text-alabaster">
            →
          </span>
        </span>

        {/* desktop: the piece slips in beside the arrow on hover */}
        <span aria-hidden className="relative hidden h-24 md:block">
          <span className="studio absolute inset-0 translate-y-2 overflow-hidden opacity-0 transition-[opacity,translate] duration-500 ease-[var(--ease-out)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            {thumb}
          </span>
        </span>
        <span className="sr-only">, {meta}</span>
      </Link>
    </li>
  );
}

/**
 * The index: men's and women's categories as one typographic list, closed by the
 * next drop (or new arrivals once it lands). Type does the work; the piece appears on hover.
 */
export default function ShopByCategory() {
  const next = nextDrop();
  const list = rows();
  const coming = waitlistGarments().find((g) => g.frontImage || g.photo);

  return (
    <section className="mx-auto max-w-7xl px-4 py-[var(--space-section)] sm:px-6" aria-labelledby="category-heading">
      <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="label text-steel-deep">The index</p>
          <Reveal variant="mask" delay={80} className="mt-2">
            <h2 id="category-heading" className="display display-md">
              Shop by piece
            </h2>
          </Reveal>
          <p className="serif-note mt-4 max-w-xs text-lg text-carbon-2">Printed tees for him and her, dresses for her — and your own design, if you&rsquo;ve got one.</p>
        </Reveal>

        <Reveal>
          <ul className="border-t hairline">
            {list.map(({ gender, category, items }, i) => (
              <Row
                key={`${gender}-${category}`}
                href={`/${gender}?category=${categorySlug(category)}`}
                garment={items[0]}
                kicker={gender === "men" ? "Men" : "Women"}
                title={category}
                meta={`${items.length} ${items.length === 1 ? "piece" : "pieces"}`}
                index={i + 1}
              />
            ))}
            <Row href="/custom" picture="printing-press" kicker="Your design" title="Custom tees" meta="From one piece" index={list.length + 1} />
            {next && (
              <Row
                href="/drop"
                garment={coming}
                kicker={`${next.code} — ${next.name}`}
                title="On the way"
                meta={`Lands ${new Date(next.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })}`}
                index={list.length + 2}
                accent="cobalt"
              />
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
