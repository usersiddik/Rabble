import Link from "next/link";
import CategoryBand from "@/components/CategoryBand";
import FlipCard from "@/components/FlipCard";
import GarmentRack from "@/components/GarmentRack";
import HeroWordmark from "@/components/HeroWordmark";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import TrustStrip from "@/components/TrustStrip";
import { getGarment, liveGarments, type Garment } from "@/content/garments";

/** the four pieces under "Best of": a tee for him, one for her, a back print, a dress */
const BEST = ["reprint-tee-01", "precision-tee", "burn-your-problems-tee", "marigold-kurta-dress"];

/**
 * The homepage, kept short: the name and the crowd → three ways in → the best of
 * → for her → the rail → the promises. The footer carries the drop sign-up.
 */
export default function Home() {
  const picked = BEST.map(getGarment).filter((g): g is Garment => Boolean(g && g.status === "live"));
  const best = picked.length === 4 ? picked : [...liveGarments()].sort((a, b) => b.order - a.order).slice(0, 4);

  return (
    <>
      <HeroWordmark />

      <CategoryBand />

      {/* ——— best of ——— */}
      <section className="mx-auto max-w-7xl px-4 py-[var(--space-section)] sm:px-6" aria-labelledby="best-heading">
        <div className="mb-8 flex items-end justify-between gap-6 border-b hairline pb-4">
          <h2 id="best-heading" className="display text-xl md:text-2xl">
            Best of Rabble
          </h2>
          <Link href="/new-arrivals" className="label link-line shrink-0">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-4 md:grid-cols-4">
          {best.map((g, i) => (
            <Reveal key={g.slug} delay={i * 60}>
              <FlipCard garment={g} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ——— for her ——— */}
      <section className="bg-alabaster-2" aria-labelledby="her-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-[var(--space-section)] sm:px-6 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="label text-steel-deep">The dress edit</p>
            <h2 id="her-heading" className="display mt-4 text-[clamp(3.25rem,8vw,6.5rem)]">
              For
              <br />
              her
            </h2>
            <p className="mt-5 max-w-sm text-base text-carbon-2">Dresses from our partner label and printed tees cut for her — oversized, baby and everything between.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/women" className="btn btn-carbon !px-8 !py-4">
                Shop women
              </Link>
              <Link href="/women?category=dresses" className="label link-line">
                See the dresses
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/women" className="group relative block aspect-[4/5] overflow-hidden md:aspect-[5/6]">
              <Photo id="showcase-women" fill sizes="(min-width: 768px) 50vw, 100vw" position="50% 30%" className="transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.03]" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ——— the rail ——— */}
      <section className="relative pb-10 md:pb-14" aria-labelledby="rail-heading">
        <div className="mx-auto mb-2 flex max-w-7xl items-end justify-between gap-6 px-4 pt-[var(--space-section)] sm:px-6">
          <h2 id="rail-heading" className="display text-xl md:text-2xl">
            On the rail
          </h2>
        </div>
        <GarmentRack />
      </section>

      <TrustStrip />
    </>
  );
}
