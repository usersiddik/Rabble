"use client";

import Link from "next/link";
import { useState } from "react";
import Colorways from "./Colorways";
import GarmentCutout, { GarmentFrame } from "./GarmentCutout";
import SpecSheet from "./SpecSheet";
import { SizeGuideDialog } from "./SizeGuide";
import { useCart } from "@/lib/cart";
import { useDialog } from "@/lib/useDialog";
import { formatINR, genderLabel, hasSide, isFramed, type Garment, type Side } from "@/content/garments";
import { site } from "@/content/site";

interface QuickViewProps {
  garment: Garment;
  /** which side the stage opens on — the back-print feature opens on the back */
  initialSide?: Side;
  onClose: () => void;
}

/**
 * A look without leaving the rail: both sides on the stage, colourways, sizes and the bag.
 * A bottom sheet on phones, a centred card above. Adding closes it and opens the bag,
 * which confirms the line in words.
 */
export default function QuickView({ garment: initial, initialSide = "front", onClose }: QuickViewProps) {
  const { add } = useCart();
  const [garment, setGarment] = useState(initial);
  const [side, setSide] = useState<Side>(hasSide(initial, initialSide) ? initialSide : "front");
  const [size, setSize] = useState<string | null>(initial.sizes.length === 1 ? initial.sizes[0] : null);
  const [error, setError] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const panelRef = useDialog<HTMLDivElement>(!guideOpen, onClose, { initialFocus: "[data-autofocus]" });

  const live = garment.status === "live";
  const framed = isFramed(garment);
  const twoSided = !framed && hasSide(garment, "back");
  const titleId = `qv-${garment.slug}`;

  const pick = (g: Garment) => {
    setGarment(g);
    setSide("front");
    if (size && !g.sizes.includes(size)) setSize(null);
  };

  const addToBag = () => {
    if (!size) {
      setError(true);
      return;
    }
    onClose();
    add(garment.slug, size, 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
      <button type="button" tabIndex={-1} aria-label="Close quick view" onClick={onClose} className="absolute inset-0 bg-carbon/45" style={{ animation: "fade-in 0.3s both" }} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="sheet relative grid max-h-[92svh] w-full grid-rows-[auto_1fr] overflow-hidden rounded-t-[1.25rem] bg-alabaster shadow-[var(--shadow-float)] outline-none md:max-h-[min(44rem,90svh)] md:max-w-4xl md:grid-cols-[1.05fr_1fr] md:grid-rows-1 md:rounded-[var(--radius-xs)]"
      >
        {/* grab handle — phones read it as "this sheet slides" */}
        <span aria-hidden className="absolute left-1/2 top-2 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-carbon/20 md:hidden" />

        {/* ——— stage ——— */}
        <div className={`relative overflow-hidden bg-alabaster-2 ${framed ? "h-[46svh] min-h-[18rem]" : "h-[38svh] min-h-[15rem]"} md:h-auto`}>
          {framed ? (
            <div key={garment.slug} className="stage-in absolute inset-0">
              <GarmentFrame garment={garment} sizes="(min-width: 768px) 460px, 100vw" />
            </div>
          ) : (
            <>
              <div aria-hidden className="disc w-[68%] max-w-[22rem] md:w-[76%]" />
              <div key={`${garment.slug}-${side}`} className="stage-in absolute inset-0 flex items-center justify-center p-[9%]">
                <GarmentCutout garment={garment} side={side} hanger={false} sizes="(min-width: 768px) 460px, 70vw" className="max-h-full w-auto max-w-full" alt={`${garment.name} in ${garment.color}, ${side}`} />
              </div>
            </>
          )}
          {twoSided && (
            <div role="group" aria-label="Side" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 rounded-full border border-carbon/10 bg-alabaster/80 p-1 backdrop-blur-sm">
              {(["front", "back"] as const).map((s) => (
                <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)} className="pill label border-0 px-4 py-1.5">
                  {s}
                </button>
              ))}
            </div>
          )}
          <button type="button" onClick={onClose} className="label absolute right-3 top-3 rounded-full bg-alabaster/80 px-3 py-2 backdrop-blur-sm hover:text-terracotta md:right-4 md:top-4">
            Close
          </button>
        </div>

        {/* ——— facts & the bag ——— */}
        <div className="overflow-y-auto px-5 pb-6 pt-5 md:px-8 md:py-8">
          <p className="label text-steel-deep">
            {genderLabel(garment)} <span aria-hidden className="text-carbon/25">/</span> {garment.category}
            {!live && <span className="ml-2 text-cobalt">Drop 02 — waitlist</span>}
          </p>
          <h2 id={titleId} className="display mt-2 text-2xl md:text-3xl">
            {garment.name}
          </h2>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="price-light text-3xl text-carbon md:text-4xl">{formatINR(garment.price)}</span>
            {garment.compareAt && <span className="tabular text-sm text-steel-deep line-through">{formatINR(garment.compareAt)}</span>}
            <span className="text-xs text-steel-deep">incl. GST</span>
          </p>

          <Colorways garment={garment} onPick={pick} className="mt-6" />

          {live ? (
            <>
              <div className="mt-6">
                <div className="flex items-baseline justify-between">
                  <p className="label" id={`${titleId}-size`}>
                    Size{size ? <span className="font-normal normal-case tracking-normal text-steel-deep"> — {size}</span> : null}
                  </p>
                  <button type="button" onClick={() => setGuideOpen(true)} className="text-xs text-steel-deep underline underline-offset-2 hover:text-terracotta">
                    Size guide
                  </button>
                </div>
                <div role="group" aria-labelledby={`${titleId}-size`} className="mt-3 grid grid-cols-6 gap-1.5">
                  {garment.sizes.map((s, i) => (
                    <button
                      key={s}
                      type="button"
                      data-autofocus={i === 0 ? "" : undefined}
                      aria-pressed={size === s}
                      onClick={() => {
                        setSize(s);
                        setError(false);
                      }}
                      className="pill tabular h-11 text-sm font-medium"
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {error && (
                  <p role="alert" className="mt-2 text-xs font-medium text-terracotta">
                    Pick a size first — the bag insists.
                  </p>
                )}
              </div>
              <button type="button" onClick={addToBag} className="btn btn-carbon mt-5 w-full !py-4">
                {size ? `Add size ${size} to bag` : "Add to bag"}
              </button>
            </>
          ) : (
            <Link href={`/product/${garment.slug}`} onClick={onClose} data-autofocus className="btn btn-carbon mt-6 w-full !py-4">
              Get notified when it lands
            </Link>
          )}

          <Link href={`/product/${garment.slug}`} onClick={onClose} className="label link-line mt-4 inline-block">
            {garment.print ? <>Full details &amp; print spec</> : "Full details"}
          </Link>

          <SpecSheet garment={garment} className="mt-7 border-t hairline pt-6" />

          <p className="mt-6 text-[0.7rem] text-steel-deep">
            {site.payments.join(" · ")} — free shipping over {formatINR(site.freeShippingOver)} — {site.returnsWindowDays}-day returns
          </p>
        </div>
      </div>
      <SizeGuideDialog open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
