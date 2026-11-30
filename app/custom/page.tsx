import type { Metadata } from "next";
import CustomTeeBuilder from "@/components/CustomTeeBuilder";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Custom tees",
  description: "Upload your artwork, see it on the tee, pick colour, fit, placement and sizes — printed in Bengaluru.",
  alternates: { canonical: "/custom" },
};

const STEPS = [
  { title: "Send the artwork", body: "Upload it here and see it on the tee. A PNG with a transparent background prints cleanest." },
  { title: "Get a proof", body: "We reply with a mock-up and a price for your sizes and quantity before anything is printed." },
  { title: "We print it", body: `Printed in ${site.city} on the tee you picked, then packed and shipped to you.` },
];

export default function CustomPage() {
  return (
    <>
      {/* ——— opening ——— */}
      <section className="relative overflow-hidden bg-carbon text-alabaster">
        <div className="absolute inset-0">
          <Photo id="printing-press" fill priority sizes="100vw" className="opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/75 to-carbon/10" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 md:pb-20 md:pt-24">
          <p className="label text-alabaster/70">Custom tees</p>
          <h1 className="display mt-3 max-w-3xl text-[2.9rem] sm:text-6xl lg:text-[5.5rem]">
            <span className="mask-line">
              <span className="mask-up">Your art.</span>
            </span>
            <span className="mask-line">
              <span className="mask-up" style={{ "--mask-delay": "140ms" } as React.CSSProperties}>
                Our <span className="serif-note lowercase text-terracotta">press.</span>
              </span>
            </span>
          </h1>
          <p className="mt-5 max-w-md text-base text-alabaster/75 md:text-lg">
            One tee or fifty. A band, a team, a wedding, an inside joke. Bring the design — we&rsquo;ll put it on the tee.
          </p>
          <a href="#builder" className="btn btn-alabaster mt-8">
            Start your tee
          </a>
        </div>
      </section>

      {/* ——— how it works ——— */}
      <section className="border-b hairline" aria-label="How it works">
        <ol className="mx-auto grid max-w-7xl px-4 sm:px-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 70} className={`border-b hairline py-7 last:border-b-0 md:border-b-0 md:py-10 md:pr-8 ${i ? "md:border-l md:pl-8" : ""}`}>
              <span className="price-light tabular block text-3xl text-carbon/25">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-4 text-sm font-semibold">{s.title}</h2>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-steel-deep">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ——— the builder ——— */}
      <section id="builder" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 md:py-20" aria-labelledby="builder-heading">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label text-steel-deep">Build it</p>
            <h2 id="builder-heading" className="display display-md mt-2">
              Make it yours
            </h2>
          </div>
          <p className="serif-note max-w-xs text-lg text-carbon-2 md:text-right">Questions first? WhatsApp {site.whatsapp.display}.</p>
        </div>
        <CustomTeeBuilder />
      </section>
    </>
  );
}
