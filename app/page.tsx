import Link from "next/link";
import BackPrintFeature from "@/components/BackPrintFeature";
import CategoryShowcase from "@/components/CategoryShowcase";
import DropCountdown from "@/components/DropCountdown";
import FlipCard from "@/components/FlipCard";
import GarmentRack from "@/components/GarmentRack";
import JoinDrop from "@/components/JoinDrop";
import Marquee from "@/components/Marquee";
import { NoiseBars } from "@/components/Noise";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import ShopByCategory from "@/components/ShopByCategory";
import Photo from "@/components/Photo";
import TrustStrip from "@/components/TrustStrip";
import WomenEdit from "@/components/WomenEdit";
import { liveGarments } from "@/content/garments";
import { currentDrop, nextDrop } from "@/content/drops";
import { manifesto } from "@/content/manifesto";
import { ticker } from "@/content/site";

/**
 * The homepage reads like an issue of a magazine:
 *   the rack (cover) → two moods (contents) → the stage (the campaign) → for her
 *   → new this week → how it's made → the index → the next drop → the point of view.
 * One sign-up on the page (the drop), one in the footer.
 */
export default function Home() {
  const live = currentDrop();
  const next = nextDrop();
  const fresh = [...liveGarments()].sort((a, b) => b.order - a.order).slice(0, 4);

  return (
    <>
      {/* ——— cover: the garment rack ——— */}
      <section className="relative bg-alabaster" aria-labelledby="rack-heading">
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-alabaster-2 to-transparent" />
        <h1 id="rack-heading" className="sr-only">
          Rabble — {live.code} {live.name}, live now. Printed tees and boutique wear for men and women, on the rack.
        </h1>
        <div className="relative pb-10 pt-4 md:pb-14">
          <GarmentRack />
        </div>
      </section>

      <Marquee items={ticker} />

      {/* ——— contents: two moods, one crowd ——— */}
      <CategoryShowcase />

      {/* ——— the campaign: the back is the front ——— */}
      <BackPrintFeature />

      {/* ——— for her: dresses & tees ——— */}
      <WomenEdit />

      {/* ——— new this week ——— */}
      <section className="mx-auto max-w-7xl px-4 py-[var(--space-section)] sm:px-6" aria-labelledby="new-heading">
        <Reveal className="mb-8 flex items-end justify-between gap-6 md:mb-10">
          <div>
            <p className="label text-steel-deep">Fresh off the press</p>
            <Reveal variant="mask" delay={80} className="mt-2">
              <h2 id="new-heading" className="display display-md">
                New this week
              </h2>
            </Reveal>
          </div>
          <Link href="/new-arrivals" className="label link-line shrink-0">
            View all
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-4 md:grid-cols-4">
          {fresh.map((g, i) => (
            <Reveal key={g.slug} delay={i * 70}>
              <FlipCard garment={g} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ——— how it's made, how it ships ——— */}
      <TrustStrip />

      {/* ——— the index ——— */}
      <ShopByCategory />

      {/* ——— drop 02 ——— */}
      {next && (
        <section className="grain relative overflow-hidden bg-carbon py-[var(--space-section)] text-alabaster" aria-labelledby="drop-heading">
          <NoiseBars seed={31} count={140} aspect={0.1} className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-alabaster/[0.05]" />
          <div className="relative z-[2] mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-16">
              <Reveal>
                <p className="label text-cobalt-light">
                  {next.code} — {next.name}
                </p>
                <Reveal variant="mask" delay={80} className="mt-3">
                  <h2 id="drop-heading" className="display display-lg">
                    {next.tagline}
                  </h2>
                </Reveal>
                <p className="mt-5 max-w-md text-lg text-alabaster/70">{next.blurb}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/drop" className="btn btn-alabaster">
                    See the drop
                  </Link>
                  <Link href="/new-arrivals#chapter-2" className="btn btn-ghost !border-alabaster/30 !text-alabaster hover:!bg-alabaster hover:!text-carbon">
                    The pieces
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <DropCountdown target={next.date} tone="dark" />
                <JoinDrop source="home-drop" tone="dark" className="relative mt-5" />
                <p className="mt-3 text-xs text-alabaster/50">The list gets the link an hour before anyone else.</p>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ——— the point of view: manifesto band ——— */}
      <section className="relative overflow-hidden bg-alabaster-2 py-[var(--space-section)]" aria-labelledby="campaign-heading">
        {/* the noise drifts against the scroll, behind the manifesto line */}
        <Parallax speed={0.05} className="pointer-events-none absolute inset-x-0 -bottom-8 h-48">
          <NoiseBars seed={13} count={120} aspect={0.12} className="h-full w-full text-carbon/5" />
        </Parallax>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <Reveal>
            <p className="label text-steel-deep">The point of all this</p>
            <Reveal variant="mask" delay={80} className="mt-4">
              <h2 id="campaign-heading" className="display display-lg">
                A rabble is just a crowd <span className="serif-note lowercase text-terracotta">with a point of view.</span>
              </h2>
            </Reveal>
          </Reveal>
          <Reveal delay={140} className="lg:pb-3">
            <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-[var(--radius-xs)]">
              <Photo id="crowd-street" fill position="50% 40%" sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
            <p className="serif-note text-2xl text-carbon">{manifesto.lede}</p>
            <p className="mt-4 text-sm leading-relaxed text-carbon-2">{manifesto.opening[2]}</p>
            <Link href="/about" className="btn btn-carbon mt-7">
              Read the manifesto
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
