import Image from "next/image";
import Link from "next/link";
import { currentDrop } from "@/content/drops";
import { photo } from "@/content/photos";

/**
 * The homepage hero: the name, very large, with two of the crowd standing in front of it.
 * A three-line tagline top left, one button and one link bottom left, the live drop bottom
 * right — and nothing else. Server-rendered, no client script.
 */
export default function HeroWordmark() {
  const drop = currentDrop();
  const him = photo("hero-him");
  const her = photo("hero-her");

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-[#edece7]">
      <div className="relative mx-auto flex h-[min(calc(100svh-6.25rem),52rem)] min-h-[36rem] max-w-7xl flex-col px-4 py-6 sm:px-6 md:py-8">
        <h1 id="hero-title" className="label relative z-[3] text-[0.95rem] leading-[1.5] tracking-[0.2em] text-carbon sm:text-sm">
          Noise
          <br />
          you can
          <br />
          <span className="border-b-2 border-carbon pb-0.5">wear.</span>
          <span className="sr-only"> RABBLE — printed tees for men and women, and dresses for her. Printed in Bengaluru.</span>
        </h1>

        {/* the name, behind the crowd */}
        <p
          aria-hidden
          className="rise display pointer-events-none absolute inset-x-0 top-[27%] z-[1] -translate-y-1/2 select-none whitespace-nowrap text-center text-[clamp(3.3rem,14.4vw,14.25rem)] leading-none text-carbon xl:top-[44%]"
        >
          Rabble
        </p>

        {/* two of the crowd: he is cropped by the frame's lower edge, she stands on the floor (phones: just him) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[32%] z-[2] flex items-end justify-center gap-[4%] xl:top-[10%]">
          
          <Image src={him.src} alt={him.alt} width={him.width} height={him.height} priority sizes="(min-width: 1280px) 16vw, 50vw" className="rise relative h-full w-auto max-w-[52%] object-contain object-bottom xl:max-w-none" style={{ "--rise-delay": "120ms" } as React.CSSProperties} />
          <Image src={her.src} alt={her.alt} width={her.width} height={her.height} priority sizes="(min-width: 1280px) 26vw, 1px" className="rise relative mb-[3%] hidden h-[86%] w-auto object-contain object-bottom drop-shadow-[0_24px_24px_rgb(0_0_0/0.10)] xl:block" style={{ "--rise-delay": "200ms" } as React.CSSProperties} />
        </div>

        {/* the two things to do */}
        <div className="relative z-[3] mt-auto flex flex-col items-start gap-4">
          <Link href="/new-arrivals" className="btn btn-carbon w-full !px-9 !py-4 sm:w-auto">
            Shop now
          </Link>
          <Link href="/new-arrivals#chapter-1" className="label link-line">
            Explore new in
          </Link>
        </div>
        <p className="label absolute bottom-6 right-4 z-[3] hidden text-right text-steel-deep sm:right-6 md:bottom-8 md:block">
          {drop.code} — {drop.name}
          <br />
          <span className="text-carbon">Live now</span>
        </p>
      </div>
    </section>
  );
}
