import Link from "next/link";
import FlipCard from "./FlipCard";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { byGender, categorySlug, type Category } from "@/content/garments";

/**
 * The women's edit on the homepage: a campaign spread (one large photograph, two small)
 * beside the pieces themselves — dresses first, then tees — and a way into each.
 */
export default function WomenEdit() {
  const women = byGender("women").filter((g) => g.status === "live");
  const pieces = [...women.filter((g) => g.category === "Dresses"), ...women.filter((g) => g.category !== "Dresses")].slice(0, 4);
  const cats = [...new Set(women.map((g) => g.category))] as Category[];

  return (
    <section className="bg-ivory py-[var(--space-section)]" aria-labelledby="women-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <p className="label text-terracotta">For her</p>
            <Reveal variant="mask" delay={80} className="mt-2">
              <h2 id="women-heading" className="display display-lg">
                Dresses <span className="serif-note lowercase text-terracotta">&amp; the</span> tees
              </h2>
            </Reveal>
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <Link key={c} href={`/women?category=${categorySlug(c)}`} className="pill label px-4 py-2">
                {c}
              </Link>
            ))}
            <Link href="/women" className="btn btn-carbon !py-2.5">
              Shop women
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-6">
          {/* the spread */}
          <Reveal className="grid grid-cols-2 gap-3 sm:gap-4">
            <Link href="/women?category=dresses" className="group relative col-span-2 block aspect-[4/5] overflow-hidden rounded-[var(--radius-xs)] sm:aspect-[5/4] lg:aspect-[4/3]">
              <Photo id="women-lead" fill sizes="(min-width: 1024px) 55vw, 100vw" className="transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.03]" />
              <span className="absolute inset-0 bg-gradient-to-t from-carbon/55 to-transparent" />
              <span className="absolute bottom-5 left-5 right-5 text-alabaster">
                <span className="label block text-alabaster/80">The dress edit</span>
                <span className="display mt-1 block text-2xl md:text-3xl">Made for the heat</span>
              </span>
            </Link>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-xs)]">
              <Photo id="women-2" fill sizes="(min-width: 1024px) 27vw, 50vw" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-xs)]">
              <Photo id="women-3" fill sizes="(min-width: 1024px) 27vw, 50vw" />
            </div>
          </Reveal>

          {/* the pieces */}
          <div className="grid grid-cols-2 content-start gap-x-3 gap-y-9 sm:gap-x-4">
            {pieces.map((g, i) => (
              <Reveal key={g.slug} delay={i * 70}>
                <FlipCard garment={g} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
