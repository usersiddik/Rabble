"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import GarmentCutout from "./GarmentCutout";
import { PlusIcon } from "./SpecSheet";
import { formatINR, getGarment, hasSide, liveGarments, type Garment } from "@/content/garments";

const QuickView = dynamic(() => import("./QuickView"), { ssr: false });

/** the order the stage turns through; any other qualifying piece follows */
const CURATED: string[] = [];

/**
 * Printed tees photographed from behind, shown from behind. Until there are at least three,
 * the stage shows printed tees from the front instead — it never draws a back it hasn't seen.
 */
function lineup(): { pieces: Garment[]; fromBehind: boolean } {
  const printed = liveGarments().filter((g) => g.print && g.frontImage);
  const backs = printed.filter((g) => hasSide(g, "back"));
  const fromBehind = backs.length >= 3;
  const pool = fromBehind ? backs : printed;
  const picked = CURATED.map((s) => getGarment(s)).filter((g): g is Garment => Boolean(g && pool.includes(g)));
  return { pieces: [...picked, ...pool.filter((g) => !picked.includes(g))].slice(0, 6), fromBehind };
}

const pad2 = (n: number) => String(n).padStart(2, "0");
const firstSentence = (text: string) => text.match(/^[^.!?]+[.!?]/)?.[0] ?? text;

/**
 * The campaign stage. One piece at a time, turned round: the back print is the hero,
 * on a pale disc in a quiet grey field. Light type for the facts, a placement sheet
 * for the print, bars to move along, the round "+" to take it.
 */
export default function BackPrintFeature() {
  const { pieces, fromBehind } = lineup();
  const [i, setI] = useState(0);
  const [quick, setQuick] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  // a swipe ends in a click on the stage link; that click must not navigate
  const swiped = useRef(false);
  if (pieces.length === 0) return null;

  const g = pieces[i];
  const side = fromBehind ? "back" : "front";
  const go = (n: number) => setI((n + pieces.length) % pieces.length);

  const facts: { label: string; value: string; note?: string; swatch?: string }[] = [
    { label: "Placement", value: g.print!.placements.join(" & "), note: g.print!.artwork },
    { label: "Print", value: g.print!.method, note: "Printed in Bengaluru" },
    { label: "Colour", value: g.color, swatch: g.art.colors.body },
    { label: "Cloth", value: g.gsm ? `${g.gsm} GSM` : g.fabric, note: g.gsm ? g.fabric : undefined },
  ];

  return (
    <section
      aria-labelledby="backprint-heading"
      aria-roledescription="carousel"
      className="grain grain-light relative overflow-hidden bg-[#ebeae4]"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLElement && e.target.closest("[role=dialog]")) return;
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div className="relative z-[2] mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:py-16">
        {/* masthead */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="label text-steel-deep">{fromBehind ? "The back is the front" : "On the stage"}</p>
            <h2 id="backprint-heading" className="display display-md mt-2">
              {fromBehind ? (
                <>
                  Read it <span className="serif-note lowercase text-terracotta">from behind.</span>
                </>
              ) : (
                <>
                  Read it <span className="serif-note lowercase text-terracotta">up close.</span>
                </>
              )}
            </h2>
          </div>
          <p className="label tabular hidden text-steel-deep sm:block" aria-hidden>
            {pad2(i + 1)} <span className="text-carbon/25">/</span> {pad2(pieces.length)}
          </p>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)_minmax(0,1fr)] lg:gap-10">
          {/* the piece: light type, like a caption under a photograph */}
          <div className="order-2 lg:order-1" aria-live="polite" aria-atomic="true">
            <div key={g.slug}>
              <p className="copy-in label text-steel-deep">
                {g.gender === "women" ? "Women" : "Men"} <span aria-hidden className="text-carbon/25">/</span> {g.category}
              </p>
              <h3 className="copy-in title-light mt-3 text-[2.5rem] sm:text-5xl xl:text-[3.5rem]" style={{ "--copy-delay": "60ms" } as React.CSSProperties}>
                {g.name}
                <span className="mt-1 block text-[0.62em] leading-tight text-steel-deep">in {g.color}</span>
              </h3>
              <p className="copy-in price-light mt-5 text-[2.25rem] xl:text-5xl" style={{ "--copy-delay": "120ms" } as React.CSSProperties}>
                {formatINR(g.price)}
              </p>
              <p className="copy-in mt-5 max-w-sm text-sm leading-relaxed text-carbon-2" style={{ "--copy-delay": "180ms" } as React.CSSProperties}>
                {firstSentence(g.description)}
              </p>
            </div>
          </div>

          {/* the stage: swipe on touch, arrows on keyboard, bars below */}
          <div
            className="relative order-1 aspect-[5/6] w-full touch-pan-y select-none sm:mx-auto sm:max-w-[28rem] lg:order-2 lg:max-w-none"
            onPointerDown={(e) => {
              swipe.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              const s = swipe.current;
              swipe.current = null;
              if (!s) return;
              const dx = e.clientX - s.x;
              swiped.current = Math.abs(dx) > 8;
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(i + (dx < 0 ? 1 : -1));
            }}
            onClickCapture={(e) => {
              if (swiped.current) e.preventDefault();
              swiped.current = false;
            }}
          >
            <div aria-hidden className="disc w-[94%]" />
            <Link href={`/product/${g.slug}`} key={g.slug} draggable={false} className="stage-in absolute inset-[3%] flex items-center justify-center">
              <GarmentCutout garment={g} side={side} hanger={false} sizes="(min-width: 1024px) 30rem, 90vw" alt={`${g.name} in ${g.color}, ${side === "back" ? "seen from the back" : "front"}`} className="max-h-full w-auto max-w-full drop-shadow-[0_30px_40px_rgb(0_0_0/0.16)]" />
            </Link>
          </div>

          {/* the placement sheet */}
          <dl key={`facts-${g.slug}`} className="spec-sheet order-3 grid-cols-2 lg:grid-cols-1 lg:justify-self-end lg:pl-6">
            {facts.map((f, n) => (
              <div key={f.label} className="copy-in lg:border-l lg:border-carbon/10 lg:pl-5" style={{ "--copy-delay": `${80 + n * 50}ms` } as React.CSSProperties}>
                <dt>{f.label}</dt>
                <dd>
                  {f.swatch && <span aria-hidden className="mr-1.5 inline-block size-2.5 rounded-full border border-carbon/20 align-[-1px]" style={{ background: f.swatch }} />}
                  {f.value}
                  {f.note && <small>{f.note}</small>}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* the foot of the stage: where you are, and the one thing to do */}
        <div className="mt-10 flex items-center justify-between gap-4 lg:mt-6">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous piece" onClick={() => go(i - 1)} className="flex size-10 items-center justify-center rounded-full border border-carbon/15 transition-colors hover:border-carbon">
              ←
            </button>
            <div role="group" aria-label="Pieces" className="flex items-center gap-1">
              {pieces.map((p, n) => (
                <button key={p.slug} type="button" className="seg" aria-current={n === i ? "true" : undefined} aria-label={`${n + 1} of ${pieces.length}: ${p.name}`} onClick={() => go(n)}>
                  <span />
                </button>
              ))}
            </div>
            <button type="button" aria-label="Next piece" onClick={() => go(i + 1)} className="flex size-10 items-center justify-center rounded-full border border-carbon/15 transition-colors hover:border-carbon">
              →
            </button>
          </div>
          <div className="flex items-center gap-4">
            <Link href={`/product/${g.slug}`} className="label link-line hidden sm:inline">
              Full details<span className="sr-only">: {g.name}</span>
            </Link>
            <button type="button" onClick={() => setQuick(true)} aria-haspopup="dialog" className="btn-round !size-14">
              <PlusIcon className="size-5" />
              <span className="sr-only">Add {g.name} to bag — choose a size</span>
            </button>
          </div>
        </div>
      </div>

      {quick && <QuickView garment={g} initialSide={side} onClose={() => setQuick(false)} />}
    </section>
  );
}
