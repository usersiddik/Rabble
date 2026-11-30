"use client";

import { useState } from "react";
import GarmentCutout from "./GarmentCutout";
import Photo from "./Photo";
import { badgeLabel, hasSide, type Garment, type Side } from "@/content/garments";
import type { PhotoId } from "@/content/photos";

type View = { key: string; label: string } & ({ kind: "cutout"; side: Side } | { kind: "photo"; id: PhotoId; focus?: string });

/** Every view the catalogue has of this piece: its cutout sides first, then its full-frame photos. */
function viewsOf(g: Garment): View[] {
  const views: View[] = [];
  if (g.frontImage || !g.photo) views.push({ key: "front", label: "Front", kind: "cutout", side: "front" });
  if (g.frontImage && hasSide(g, "back")) views.push({ key: "back", label: "Back", kind: "cutout", side: "back" });
  if (g.photo) views.push({ key: "photo", label: g.frontImage ? "Worn" : "Look", kind: "photo", id: g.photo, focus: g.photoFocus });
  (g.gallery ?? []).forEach((id, i) => views.push({ key: `g${i}`, label: `Look ${i + 2}`, kind: "photo", id }));
  return views;
}

/**
 * Product page viewer: the piece on the stage (a cutout on the disc, or a photograph filling
 * the frame), with a thumbnail for each view. Switching turns it like the garment on its
 * hanger: to 90°, swap, back to 0°, with a slight lift.
 */
export default function GarmentViewer({ garment }: { garment: Garment }) {
  const views = viewsOf(garment);
  // `selected` is the choice (buttons follow it at once); `shown` is what's on the stage
  const [selected, setSelected] = useState(views[0].key);
  const [shown, setShown] = useState(views[0].key);
  const [phase, setPhase] = useState<"enter" | "idle" | "out" | "in">("enter");

  const select = (key: string) => {
    setSelected(key);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(key);
      setPhase("idle");
      return;
    }
    if (phase === "idle" && key !== shown) setPhase("out");
  };
  const onTurnEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (phase === "out") {
      setShown(selected);
      setPhase("in");
    } else {
      // a click that landed mid-turn still gets its view
      setPhase(selected !== shown ? "out" : "idle");
    }
  };

  const view = views.find((v) => v.key === shown) ?? views[0];
  const badge = badgeLabel(garment);

  return (
    // self-start: the grid row is as tall as the info column; stretching would break the 4:5 stage
    <div className="flex flex-col gap-3 md:sticky md:top-20 md:flex-row-reverse md:self-start">
      <div
        id="garment-stage"
        role="tabpanel"
        aria-label={`${garment.name} — ${view.label}`}
        className={`viewer-stage relative aspect-[4/5] flex-1 overflow-hidden ${view.kind === "cutout" ? "grain grain-light bg-[#ebeae4]" : "bg-alabaster-2"}`}
      >
        {view.kind === "cutout" && <div aria-hidden className="disc w-[80%] !top-[48%]" />}
        <div className="viewer-face relative z-[2] h-full w-full" data-phase={phase} onAnimationEnd={onTurnEnd}>
          {view.kind === "cutout" ? (
            <div className="flex h-full w-full items-center justify-center p-[7%]">
              <GarmentCutout garment={garment} side={view.side} priority className="h-full w-auto max-w-full" />
            </div>
          ) : (
            <Photo id={view.id} fill priority sizes="(min-width: 768px) 45vw, 100vw" position={view.focus} alt={`${garment.name} in ${garment.color}`} />
          )}
        </div>
        {badge && (
          <span className={`hang-tag absolute left-4 top-4 z-[3] ${garment.badge === "new" ? "hang-tag--terracotta" : garment.badge === "waitlist" ? "hang-tag--cobalt" : ""}`}>{badge}</span>
        )}
        {/* the quick switch on the stage itself: thumb-reachable on phones */}
        {views.length > 1 && (
          <div className="absolute bottom-4 left-1/2 z-[3] flex -translate-x-1/2 rounded-full border border-carbon/10 bg-alabaster/85 p-1 backdrop-blur-sm md:hidden" role="group" aria-label="Garment views">
            {views.map((v) => (
              <button key={v.key} type="button" aria-pressed={v.key === selected} onClick={() => select(v.key)} className={`label whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors ${v.key === selected ? "bg-carbon text-alabaster" : "text-carbon-2"}`}>
                {v.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {views.length > 1 && (
        <div className="hidden gap-3 md:flex md:flex-col" role="tablist" aria-label="Garment views">
          {views.map((v) => (
            <button
              key={v.key}
              type="button"
              role="tab"
              aria-selected={v.key === selected}
              aria-controls="garment-stage"
              onClick={() => select(v.key)}
              className={`studio relative h-28 w-[5.5rem] shrink-0 overflow-hidden transition-[opacity,box-shadow] ${v.key === selected ? "shadow-[inset_0_0_0_1px_var(--color-carbon)]" : "opacity-55 hover:opacity-100"}`}
            >
              {v.kind === "cutout" ? (
                <span className="absolute inset-2 bottom-5 flex items-center justify-center">
                  <GarmentCutout garment={garment} side={v.side} hanger={false} sizes="88px" className="max-h-full w-auto" alt="" />
                </span>
              ) : (
                <Photo id={v.id} fill sizes="88px" position={v.focus} alt="" />
              )}
              <span className={`micro absolute bottom-1.5 left-0 right-0 text-center ${v.kind === "photo" ? "text-alabaster drop-shadow" : "text-steel-deep"}`}>{v.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
