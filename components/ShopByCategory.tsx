import Link from "next/link";
import GarmentCutout from "./GarmentCutout";
import Reveal from "./Reveal";
import { categorySlug, garments, getGarment, liveGarments, type Category } from "@/content/garments";
import { nextDrop } from "@/content/drops";

/** each row opens its collection with the category already picked; `hero` is the piece shown beside it */
const ROWS: { gender: "men" | "women"; category: Category; hero: string }[] = [
  { gender: "men", category: "Tees", hero: "reprint-tee-01" },
  { gender: "men", category: "Sweats & Hoods", hero: "static-hoodie" },
  { gender: "men", category: "Jackets", hero: "second-shift-trucker" },
  { gender: "women", category: "Tees", hero: "open-invite-tee" },
  { gender: "women", category: "Sweats & Hoods", hero: "sunstrike-crop-hood" },
];

interface RowProps {
  href: string;
  slug: string;
  kicker: string;
  title: string;
  meta: string;
  index: number;
  accent?: "cobalt";
}

function Row({ href, slug, kicker, title, meta, index, accent }: RowProps) {
  const garment = getGarment(slug)!;
  return (
    <li className="border-b hairline">
      <Link href={href} className="group relative grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-4 py-4 md:grid-cols-[3rem_minmax(0,1fr)_auto_7rem] md:gap-8 md:py-6">
        {/* phones: the piece sits at the start of the row; desktop: the index number does */}
        <span className="studio relative block h-20 w-16 overflow-hidden md:hidden">
          <GarmentCutout garment={garment} side="front" hanger={false} alt="" className="absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)]" />
        </span>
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
          <span className="absolute inset-0 translate-y-2 opacity-0 transition-[opacity,translate] duration-500 ease-[var(--ease-out)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <GarmentCutout garment={garment} side="front" hanger={false} alt="" className="mx-auto h-full w-auto" />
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
  const newest = [...liveGarments()].sort((a, b) => b.order - a.order)[0];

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
          <p className="serif-note mt-4 max-w-xs text-lg text-carbon-2">Tees, sweats and outerwear, printed in Bengaluru in runs of a few hundred.</p>
        </Reveal>

        <Reveal>
          <ul className="border-t hairline">
            {ROWS.map(({ gender, category, hero }, i) => {
              const n = garments.filter((g) => g.gender === gender && g.category === category && g.status === "live").length;
              return (
                <Row
                  key={`${gender}-${category}`}
                  href={`/${gender}?category=${categorySlug(category)}`}
                  slug={hero}
                  kicker={gender === "men" ? "Men" : "Women"}
                  title={category}
                  meta={`${n} ${n === 1 ? "piece" : "pieces"}`}
                  index={i + 1}
                />
              );
            })}
            {next ? (
              <Row
                href="/drop"
                slug="static-hoodie-cobalt"
                kicker={`${next.code} — ${next.name}`}
                title="On the way"
                meta={`Lands ${new Date(next.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })}`}
                index={ROWS.length + 1}
                accent="cobalt"
              />
            ) : (
              <Row href="/new-arrivals" slug={newest.slug} kicker="Just landed" title="New arrivals" meta="See all" index={ROWS.length + 1} />
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
