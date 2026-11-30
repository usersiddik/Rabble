"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import Colorways from "./Colorways";
import GarmentCutout, { GarmentFrame } from "./GarmentCutout";
import Photo from "./Photo";
import { PlusIcon } from "./SpecSheet";
import { badgeLabel, formatINR, hasSide, isFramed, type Garment } from "@/content/garments";

// the quick view only ships once somebody asks for it
const QuickView = dynamic(() => import("./QuickView"), { ssr: false });

interface FlipCardProps {
  garment: Garment;
  priority?: boolean;
  /** show the drop chapter under the name */
  showDrop?: boolean;
}

/**
 * Collection card, in one of two modes:
 * - a cutout on the studio backdrop: tees with a back turn to it on hover (pointer
 *   devices) and the pale disc comes up behind the piece being looked at;
 * - a full-frame photograph (dresses on models): fills the card, and crossfades to
 *   the piece's next photo on hover when it has one.
 * The round "+" is always there (touch included) and opens the quick view.
 */
export default function FlipCard({ garment, priority = false, showDrop = false }: FlipCardProps) {
  const [quick, setQuick] = useState(false);
  const framed = isFramed(garment);
  const canFlip = !framed && hasSide(garment, "back");
  const second = framed ? garment.gallery?.[0] : undefined;
  const waitlist = garment.status === "waitlist";
  const badge = badgeLabel(garment);

  return (
    <article className="group relative">
      <div className={`studio relative aspect-[4/5] overflow-hidden ${canFlip ? "flip" : ""}`}>
        {!framed && <div aria-hidden className="disc disc--soft w-[78%]" />}
        {framed && (
          <Link href={`/product/${garment.slug}`} tabIndex={-1} aria-hidden className="absolute inset-0 z-[1] block overflow-hidden">
            <GarmentFrame garment={garment} priority={priority} alt="" className="transition-[transform,opacity] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
            {second && (
              <span className="absolute inset-0 opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100">
                <Photo id={second} fill alt="" sizes="(min-width: 1024px) 25vw, 50vw" />
              </span>
            )}
          </Link>
        )}
        <Link href={`/product/${garment.slug}`} className={`absolute inset-0 z-[2] block outline-offset-[-4px] ${framed ? "" : "p-[9%]"}`}>
          <span className="sr-only">
            {garment.name}, {garment.color}, {formatINR(garment.price)}
            {waitlist ? " — Drop 02 waitlist" : ""}
          </span>
          {!framed && (
            <div className="flip-inner h-full w-full">
              <div className="flip-face flex h-full w-full items-center justify-center">
                <GarmentCutout garment={garment} side="front" priority={priority} alt="" className="h-full w-auto max-w-full" />
              </div>
              {canFlip && (
                <div className="flip-face flip-face--back flex h-full w-full items-center justify-center">
                  <GarmentCutout garment={garment} side="back" alt="" className="h-full w-auto max-w-full" />
                </div>
              )}
            </div>
          )}
        </Link>

        {badge && (
          <span
            className={`hang-tag absolute left-3 top-3 z-[3] ${
              garment.badge === "new" ? "hang-tag--terracotta" : garment.badge === "waitlist" ? "hang-tag--cobalt" : ""
            }`}
          >
            {badge}
          </span>
        )}

        {canFlip && (
          <span aria-hidden className="micro pointer-events-none absolute bottom-3.5 left-3.5 z-[3] hidden text-steel-deep opacity-0 transition-opacity duration-300 [@media(hover:hover)]:block group-hover:opacity-100">
            The back
          </span>
        )}

        <button
          type="button"
          onClick={() => setQuick(true)}
          aria-haspopup="dialog"
          className="btn-round absolute bottom-2.5 right-2.5 z-[3] !size-10 shadow-[var(--shadow-lift)] md:bottom-3 md:right-3 md:!size-11"
        >
          <PlusIcon />
          <span className="sr-only">
            Quick view: {garment.name}, {garment.color}
          </span>
        </button>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="min-w-0 text-[0.8125rem] font-semibold leading-snug md:text-sm">
          <Link href={`/product/${garment.slug}`} className="transition-colors hover:text-terracotta">
            {garment.name}
          </Link>
        </h3>
        <p className="tabular shrink-0 text-[0.8125rem] md:text-sm">
          {garment.compareAt && <span className="mr-1.5 text-steel-deep line-through">{formatINR(garment.compareAt)}</span>}
          {formatINR(garment.price)}
        </p>
      </div>
      <p className="mt-1 flex items-center gap-2 text-xs text-steel-deep">
        <span className="truncate">{garment.color}</span>
        <Colorways garment={garment} mode="dots" />
        {(showDrop || waitlist) && (
          <>
            <span aria-hidden>·</span>
            <span className={`shrink-0 ${waitlist ? "text-cobalt" : ""}`}>{waitlist ? "Waitlist" : `Drop 0${garment.drop}`}</span>
          </>
        )}
      </p>

      {quick && <QuickView garment={garment} onClose={() => setQuick(false)} />}
    </article>
  );
}
