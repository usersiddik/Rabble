"use client";

import { useState } from "react";
import GarmentCutout from "./GarmentCutout";
import { hasSide, type Garment, type Side } from "@/content/garments";

const BADGE_LABEL: Record<string, string> = {
  new: "New",
  "low-stock": "Low stock",
  sale: "−20%",
  waitlist: "Drop 02",
};

type View = Side | "side";

/**
 * Product page viewer. Front | Back on a studio backdrop, with thumbnails for each side
 * (and the side preview when photography provides one). Reuses <GarmentCutout />.
 * Switching sides turns the garment like it hangs on the rack: to 90°, swap, back to 0°,
 * with a slight lift.
 */
export default function GarmentViewer({ garment }: { garment: Garment }) {
  // `side` is the selection (buttons follow it at once); `shown` is the face on the stage
  const [side, setSide] = useState<View>("front");
  const [shown, setShown] = useState<View>("front");
  const [phase, setPhase] = useState<"enter" | "idle" | "out" | "in">("enter");

  const select = (v: View) => {
    setSide(v);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(v);
      setPhase("idle");
      return;
    }
    if (phase === "idle" && v !== shown) setPhase("out");
  };
  const onTurnEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (phase === "out") {
      setShown(side);
      setPhase("in");
    } else {
      // a click that landed mid-turn still gets its face
      setPhase(side !== shown ? "out" : "idle");
    }
  };
  const views: View[] = ["front"];
  if (hasSide(garment, "back")) views.push("back");
  if (garment.sidePreview) views.push("side");

  return (
    // self-start: the grid row is as tall as the info column; stretching would break the 4:5 stage
    <div className="flex flex-col gap-3 md:sticky md:top-20 md:flex-row-reverse md:self-start">
      <div
        id="garment-stage"
        role="tabpanel"
        aria-label={`${garment.name} — ${shown}`}
        className="viewer-stage grain grain-light relative aspect-[4/5] flex-1 overflow-hidden bg-[#ebeae4]"
      >
        <div aria-hidden className="disc w-[80%] !top-[48%]" />
        <div className="viewer-face relative z-[2] flex h-full w-full items-center justify-center p-[7%]" data-phase={phase} onAnimationEnd={onTurnEnd}>
          <GarmentCutout garment={garment} side={shown} priority className="h-full w-auto max-w-full" />
        </div>
        {garment.badge && (
          <span
            className={`hang-tag absolute left-4 top-4 z-[3] ${
              garment.badge === "new" ? "hang-tag--terracotta" : garment.badge === "waitlist" ? "hang-tag--cobalt" : ""
            }`}
          >
            {garment.stockNote ?? BADGE_LABEL[garment.badge]}
          </span>
        )}
        {/* the quick switch on the stage itself: thumb-reachable on phones */}
        {views.length > 1 && (
          <div className="absolute bottom-4 left-1/2 z-[3] flex -translate-x-1/2 rounded-full border border-carbon/10 bg-alabaster/85 p-1 backdrop-blur-sm md:hidden" role="group" aria-label="Garment views">
            {views.map((v) => (
              <button key={v} type="button" aria-pressed={v === side} onClick={() => select(v)} className={`label rounded-full px-4 py-1.5 transition-colors ${v === side ? "bg-carbon text-alabaster" : "text-carbon-2"}`}>
                {v}
              </button>
            ))}
          </div>
        )}
        {!garment.frontImage && (
          <p className="micro absolute right-4 top-4 z-[3] text-steel-deep">{garment.status === "waitlist" ? "Illustrated proof" : "Illustrated — photography soon"}</p>
        )}
      </div>

      {views.length > 1 && (
        <div className="hidden gap-3 md:flex md:flex-col" role="tablist" aria-label="Garment views">
          {views.map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={v === side}
              aria-controls="garment-stage"
              onClick={() => select(v)}
              className={`studio relative h-28 w-[5.5rem] shrink-0 overflow-hidden p-2 transition-[opacity,box-shadow] ${
                v === side ? "shadow-[inset_0_0_0_1px_var(--color-carbon)]" : "opacity-55 hover:opacity-100"
              }`}
            >
              <GarmentCutout garment={garment} side={v} hanger={false} className="h-[calc(100%-1rem)] w-full" alt="" />
              <span className="micro absolute bottom-1.5 left-0 right-0 text-center text-steel-deep">{v}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
