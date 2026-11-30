import Link from "next/link";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { byGender, type Category } from "@/content/garments";

const live = (gender: "men" | "women") => byGender(gender).filter((g) => g.status === "live");
const kinds = (gender: "men" | "women") => [...new Set(live(gender).map((g) => g.category))] as Category[];

/**
 * Two moods, one crowd: the men's and women's collections as two photographs, each with
 * what's on the rail. Editorial images, not product shots — the pieces live one click in.
 */
export default function CategoryShowcase() {
  const men = live("men");
  const women = live("women");

  return (
    <section className="mx-auto max-w-7xl px-4 py-[var(--space-section)] sm:px-6" aria-labelledby="mood-heading">
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label text-steel-deep">Men &amp; women — two moods, one crowd</p>
          <Reveal variant="mask" delay={80} className="mt-2">
            <h2 id="mood-heading" className="display display-md">
              Pick your noise
            </h2>
          </Reveal>
        </div>
        <p className="serif-note max-w-xs text-lg text-carbon-2 md:text-right">Loud prints for the front row. Dresses for the after-party.</p>
      </Reveal>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[1fr_1.15fr] md:gap-5">
        {/* ——— men ——— */}
        <Reveal>
          <Link href="/men" className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-xs)] bg-carbon text-alabaster md:aspect-auto md:h-full md:min-h-[38rem]">
            <Photo id="showcase-men" fill sizes="(min-width: 768px) 45vw, 100vw" className="transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon/85 via-carbon/20 to-carbon/0" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="label text-alabaster/75">
                Men <span aria-hidden className="mx-1 text-alabaster/35">/</span> {men.length} pieces on the rail
              </p>
              <h3 className="display mt-3 text-4xl md:text-6xl">
                The print
                <br />
                lab
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {kinds("men").map((t) => (
                  <li key={t} className="micro rounded-full border border-alabaster/35 px-3 py-1.5 text-alabaster/90">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="label mt-6 inline-flex items-center gap-2 text-alabaster">
                Shop men <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </p>
            </div>
          </Link>
        </Reveal>

        {/* ——— women ——— */}
        <Reveal delay={100}>
          <Link href="/women" className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-xs)] bg-sand text-alabaster md:aspect-auto md:h-full md:min-h-[38rem]">
            <Photo id="showcase-women" fill sizes="(min-width: 768px) 50vw, 100vw" className="transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-carbon/15 to-carbon/0" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="label text-alabaster/80">
                Women <span aria-hidden className="mx-1 text-alabaster/35">/</span> {women.length} pieces on the rail
              </p>
              <h3 className="display mt-3 text-4xl md:text-6xl">
                The atelier <span className="serif-note lowercase text-sand">edit</span>
              </h3>
              <p className="serif-note mt-3 max-w-xs text-lg text-alabaster/85">Graphic tees and dresses — cut for her, picked for the heat.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {kinds("women").map((t) => (
                  <li key={t} className="micro rounded-full border border-alabaster/35 px-3 py-1.5 text-alabaster/90">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="label mt-6 inline-flex items-center gap-2 text-alabaster">
                Shop women <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </p>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
