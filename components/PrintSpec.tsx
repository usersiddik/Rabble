import { NoiseBars } from "./Noise";
import type { Garment } from "@/content/garments";

/**
 * The making-of block on a product page: for a printed tee, how and where it's printed;
 * for a dress, the cloth and who makes it.
 */
export default function PrintSpec({ garment }: { garment: Garment }) {
  const { print } = garment;
  const rows: [string, string][] = print
    ? [
        ["Print", print.method],
        ["Placement", print.placements.join(" & ")],
        ["Cloth", garment.gsm ? `${garment.fabric}, ${garment.gsm} GSM` : garment.fabric],
        ["Printed in", "Bengaluru"],
      ]
    : [
        ["Cloth", garment.fabric],
        ["Fit", garment.fit.split(/[.,]/)[0].trim()],
        ["Sizes", `${garment.sizes[0]}–${garment.sizes[garment.sizes.length - 1]}`],
        ["Made by", garment.partner ? "Our partner label" : "RABBLE"],
      ];

  return (
    <section aria-labelledby="print-spec-heading" className="mt-10">
      <div className="flex items-end justify-between gap-4">
        <h2 id="print-spec-heading" className="display text-xl">
          {print ? "The print" : "The making"}
        </h2>
        <NoiseBars seed={garment.order} count={18} aspect={0.3} className="h-4 w-16 text-steel-deep" />
      </div>
      {print?.artwork && <p className="serif-note mt-3 text-lg text-carbon-2">{print.artwork}</p>}
      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-xs)] bg-carbon/10 sm:grid-cols-4">
        {rows.map(([k, v]) => (
          <div key={k} className="bg-alabaster p-4">
            <dt className="micro text-steel-deep">{k}</dt>
            <dd className="mt-1 text-sm font-semibold leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
