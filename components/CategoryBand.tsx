import Link from "next/link";
import Photo from "./Photo";
import type { PhotoId } from "@/content/photos";

const ENTRIES: { href: string; title: string; line: string; cta: string; photo: PhotoId; position?: string }[] = [
  { href: "/men", title: "Men", line: "Printed tees with something to say.", cta: "Shop men", photo: "showcase-men", position: "50% 25%" },
  { href: "/women", title: "Women", line: "Dresses and tees, cut for her.", cta: "Shop women", photo: "women-2", position: "50% 20%" },
  { href: "/custom", title: "Custom", line: "Your art, printed on our press.", cta: "Make yours", photo: "printing-proof", position: "50% 35%" },
];

/** The three ways in, on one dark band: a photo, a name, a line, a link. */
export default function CategoryBand() {
  return (
    <section aria-label="Shop by collection" className="bg-carbon text-alabaster">
      <ul className="mx-auto grid max-w-7xl gap-px px-4 py-8 sm:grid-cols-3 sm:px-6 md:py-12">
        {ENTRIES.map((e) => (
          <li key={e.href}>
            <Link href={e.href} className="group flex items-center gap-5 py-3 sm:py-0">
              <span className="relative block size-20 shrink-0 overflow-hidden md:size-24">
                <Photo id={e.photo} fill sizes="96px" position={e.position} alt="" className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105" />
              </span>
              <span className="min-w-0">
                <span className="label block text-[0.8rem] text-alabaster">{e.title}</span>
                <span className="mt-1 block text-sm text-alabaster/60">{e.line}</span>
                <span className="label mt-3 inline-flex items-center gap-1.5 text-alabaster">
                  {e.cta} <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
