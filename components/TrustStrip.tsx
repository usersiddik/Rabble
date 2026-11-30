import Reveal from "./Reveal";
import { garments } from "@/content/garments";
import { site } from "@/content/site";

const range = (values: number[]) => {
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return lo === hi ? `${lo}` : `${lo}–${hi}`;
};

/** How it's made and how it ships — four numbered notes. Every number comes from the catalogue or site facts. */
export default function TrustStrip() {
  const teeGsm = range(garments.filter((g) => g.print && g.gsm).map((g) => g.gsm!));

  const points = [
    {
      title: `Cotton tees, ${teeGsm} GSM`,
      body: "Oversized and classic for men; oversized and baby tees for women. Printed front, back or both.",
    },
    {
      title: "Printed in Bengaluru",
      body: "Designed and printed on our own press in Bengaluru, then packed and shipped from here.",
    },
    {
      title: "Your art, printed",
      body: "Custom tees from a single piece: upload the design, see it on the tee, get a proof before anything is printed.",
    },
    {
      title: `UPI, COD & ${site.returnsWindowDays}-day exchanges`,
      body: `Pay how you like, free shipping over ₹${site.freeShippingOver.toLocaleString("en-IN")}, and swap sizes over WhatsApp — no ticket, no interrogation.`,
    },
  ];

  return (
    <section className="border-y hairline bg-alabaster" aria-labelledby="trust-heading">
      <h2 id="trust-heading" className="sr-only">
        How Rabble is made and shipped
      </h2>
      <ol className="mx-auto grid max-w-7xl grid-cols-1 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {points.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={i * 70}
            className={`border-b hairline py-7 last:border-b-0 sm:py-10 sm:pr-8 lg:border-b-0 lg:pl-6 lg:first:pl-0 ${i > 0 ? "lg:border-l" : ""} ${i % 2 ? "sm:pl-6 sm:border-l" : ""} ${i < 2 ? "sm:border-b lg:border-b-0" : "sm:border-b-0"}`}
          >
            <span className="price-light tabular block text-3xl text-carbon/25">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-4 text-sm font-semibold leading-snug">{p.title}</h3>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-steel-deep">{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
