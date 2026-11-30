"use client";

import Link from "next/link";
import {
  AnimatePresence,
  LazyMotion,
  animate,
  m,
  useAnimate,
  useMotionValue,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import GarmentRender from "./GarmentRender";
import { ownHangerFor, photoFor, renderProps } from "./GarmentCutout";
import SpecSheet from "./SpecSheet";
import { RACKS, type RackFilter, type RackLineup, type RackPiece } from "@/lib/rack";
import { collectionHref, formatINR, genderLabel, hasSide } from "@/content/garments";
import { currentDrop } from "@/content/drops";
import { site } from "@/content/site";
import { useCart } from "@/lib/cart";

/* ———————————————————————————— tuning ———————————————————————————— */

const loadMotionFeatures = () => import("./motion-features").then((mod) => mod.default);

const SPRING: Transition = { type: "spring", stiffness: 140, damping: 20, mass: 0.8 };
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** side-hang compression: rotateY + scaleX of an inactive garment */
const TILT = 55;
const SQUEEZE = 0.55;

interface Sizes {
  active: number;
  side: number;
  gap: number;
}
// keep in step with `.rack` in globals.css
const DESKTOP: Sizes = { active: 380, side: 108, gap: 10 };
const LAPTOP: Sizes = { active: 280, side: 82, gap: 8 };
const TABLET: Sizes = { active: 340, side: 96, gap: 8 };
const MOBILE: Sizes = { active: 228, side: 66, gap: 4 };

/** null until mounted — the server render sizes itself from the `.rack` CSS variables */
function useSizes(): Sizes | null {
  const [sizes, setSizes] = useState<Sizes | null>(null);
  useEffect(() => {
    const mqLaptop = window.matchMedia("(min-width: 1024px) and (max-height: 900px)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqTablet = window.matchMedia("(min-width: 640px)");
    const queries = [mqLaptop, mqDesktop, mqTablet];
    const apply = () =>
      setSizes(mqLaptop.matches ? LAPTOP : mqDesktop.matches ? DESKTOP : mqTablet.matches ? TABLET : MOBILE);
    apply();
    queries.forEach((mq) => mq.addEventListener("change", apply));
    return () => queries.forEach((mq) => mq.removeEventListener("change", apply));
  }, []);
  return sizes;
}

/* ———————————————————————————— one hanger on the rail ———————————————————————————— */

interface SlotProps {
  piece: RackPiece;
  index: number;
  active: boolean;
  flipped: boolean;
  sizes: Sizes | null;
  reduced: boolean;
  /** which way this item should swing when the rack re-flows (−1, 0, 1) */
  swayDir: number;
  swayTick: number;
  /** studio inspect: the active piece steps forward, the rest slide off the rail */
  inspect: boolean;
  /** which side of the active piece this one hangs on (−1, 0, 1) */
  offset: number;
  /** px the active piece glides to reach the rail's centre while inspected */
  centreShift: number;
  /** ms before this hanger is hung on the rail; null = already there (no entrance) */
  enterDelay: number | null;
  onActivate: (i: number) => void;
  onFlip: () => void;
}

function Slot({ piece, index, active, flipped, sizes, reduced, swayDir, swayTick, inspect, offset, centreShift, enterDelay, onActivate, onFlip }: SlotProps) {
  const [swayScope, animateSway] = useAnimate();
  // whether this hanger was already open when the press began: a tap on a closed
  // hanger opens it (focus lands first), only a tap on an open one flips it
  const wasActive = useRef(false);
  const g = piece.garment;
  // the back face is only drawn once a hanger has been opened — six fewer SVGs in the first HTML
  const [showBack, setShowBack] = useState(active);
  if (active && !showBack) setShowBack(true);

  // Slot width starts as the `.rack` CSS variable (what the server rendered), snaps to the
  // same number once the breakpoint is known, and springs from there on.
  const width = useMotionValue<number | string>(active ? "var(--rack-active)" : "var(--rack-side)");
  useEffect(() => {
    if (!sizes) return;
    const target = active ? sizes.active : sizes.side;
    if (reduced || typeof width.get() === "string") {
      width.jump(target);
      return;
    }
    const controls = animate(width, target, SPRING);
    return () => controls.stop();
  }, [active, sizes, reduced, width]);

  // pendulum micro-sway, pivoting on the hook, settling to 0deg
  useEffect(() => {
    if (reduced || swayTick === 0 || !swayScope.current) return;
    const a = (swayDir === 0 ? 1.6 : 3.2) * (swayDir || 1) * (1 + (index % 3) * 0.15);
    animateSway(swayScope.current, { rotate: [0, a, -a * 0.55, a * 0.25, -a * 0.1, 0] }, { duration: 1.6, ease: EASE_OUT });
  }, [swayTick, swayDir, reduced, animateSway, swayScope, index]);

  // the three faces never change for a piece; don't re-render their SVG on every hover
  const faces = useMemo(
    () => ({
      front: (
        <GarmentRender
          {...renderProps(g, "front")}
          image={photoFor(g, "front")}
          ownHanger={ownHangerFor(g, "front")}
          tag={piece.tag}
          tagTone={piece.tagTone}
          sideShade
          className="garment-shadow h-full w-full"
        />
      ),
      // only pieces photographed from behind can turn round
      back: hasSide(g, "back") ? <GarmentRender {...renderProps(g, "back")} image={photoFor(g, "back")} ownHanger={ownHangerFor(g, "back")} className="garment-shadow h-full w-full" /> : null,
    }),
    [g, piece.tag, piece.tagTone],
  );

  const transition = reduced ? { duration: 0 } : SPRING;
  const label = `${g.name}, ${g.color} — ${formatINR(g.price)}`;
  const press = () => (wasActive.current ? onFlip() : onActivate(index));
  const stepAside = inspect && !active;

  return (
    <m.div
      role="button"
      tabIndex={stepAside ? -1 : 0}
      aria-hidden={stepAside || undefined}
      aria-label={active ? (hasSide(g, "back") ? `${label}. Press to turn it to the ${flipped ? "front" : "back"}` : label) : `${label}. Press to bring to the front`}
      aria-pressed={active}
      onHoverStart={() => {
        if (window.matchMedia("(hover: hover)").matches) onActivate(index);
      }}
      onPointerDown={() => {
        wasActive.current = active;
      }}
      onFocus={() => onActivate(index)}
      onClick={press}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (active) onFlip();
          else onActivate(index);
        }
      }}
      className={`rack-slot relative flex shrink-0 cursor-pointer justify-center outline-offset-[-2px] ${active ? "z-10" : "z-0"} ${
        stepAside ? "pointer-events-none" : ""
      } ${enterDelay === null ? "" : "rack-enter"}`}
      style={{
        width,
        height: "var(--rack-h)",
        marginInline: "calc(var(--rack-gap) / 2)",
        perspective: 1400,
        ...(enterDelay === null ? {} : ({ "--rack-delay": `${enterDelay}ms` } as React.CSSProperties)),
      }}
    >
      {/* studio inspect: the active piece lifts toward the camera, its neighbours slide off the rail */}
      <m.div
        initial={false}
        animate={
          inspect
            ? active
              ? { scale: 1.08, opacity: 1, x: centreShift }
              : { scale: 1, opacity: 0, x: offset * 60 }
            : { scale: 1, opacity: 1, x: 0 }
        }
        transition={reduced ? { duration: 0 } : { duration: 0.55, ease: EASE_IN_OUT, delay: inspect || active ? 0 : 0.12 }}
        className="pointer-events-none relative flex h-full w-full shrink-0 justify-center"
        style={{ transformOrigin: "50% 3.2%" }}
      >
      {/* the stage disc: a pale spotlight comes up behind whichever piece is at the front */}
      <span aria-hidden className={`disc disc--soft ${active ? "is-on" : ""}`} style={{ width: "92%", top: "47%" }} />
      {/* sway pivot — origin at the hanger hook */}
      <div
        ref={swayScope}
        className="pointer-events-none shrink-0"
        style={{ width: sizes ? sizes.active : "var(--rack-active)", height: "100%", transformOrigin: "50% 3.2%" }}
      >
        {/* side-profile tilt */}
        <m.div
          initial={false}
          animate={{ rotateY: active ? 0 : TILT, scaleX: active ? 1 : SQUEEZE }}
          transition={transition}
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* front / back flipper */}
          <m.div
            initial={false}
            animate={{ rotateY: active && flipped ? 180 : 0 }}
            transition={reduced ? { duration: 0 } : { ...SPRING, stiffness: 120 }}
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
              {/* its side-fold shading fades in (CSS, keyed off aria-pressed) as the garment turns away */}
              {faces.front}
            </div>
            <div
              className="absolute inset-0"
              style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              {showBack && faces.back}
            </div>
          </m.div>
        </m.div>
      </div>
      </m.div>
    </m.div>
  );
}

/* ———————————————————————————— the rack ———————————————————————————— */

function Rail({ lineup, entrance }: { lineup: RackLineup; entrance: "siblings" | "all" }) {
  const pieces = lineup.pieces;
  const sizes = useSizes();
  const reduced = useReducedMotion() ?? false;
  const { add } = useCart();
  const [active, setActive] = useState(lineup.start);
  const [flipped, setFlipped] = useState(false);
  const [swayTick, setSwayTick] = useState(0);
  const [inspect, setInspect] = useState(false);
  const [centreShift, setCentreShift] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const inspectRef = useRef(false);
  // where focus goes once the caption swaps between browsing and inspecting
  const focusNext = useRef<"size" | "inspect" | null>(null);
  const activeRef = useRef(lineup.start);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });
  const centred = useRef(false);

  const activate = useCallback((i: number) => {
    if (drag.current.moved || drag.current.down) return;
    if (inspectRef.current) return;
    if (activeRef.current === i) return;
    activeRef.current = i;
    setActive(i);
    setFlipped(false);
    setSwayTick((t) => t + 1);
  }, []);

  const flip = useCallback(() => {
    if (drag.current.moved) return;
    if (!hasSide(pieces[activeRef.current].garment, "back")) return;
    setFlipped((f) => !f);
  }, [pieces]);

  // keep the active hanger centred whenever the rail overflows (mobile, tablet, narrow desktop).
  // Computed from the known slot sizes rather than the DOM, since the slots are mid-animation.
  useEffect(() => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track || !sizes) return;
    const full = sizes.active + (pieces.length - 1) * sizes.side + pieces.length * sizes.gap;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    if (full + 2 * pad <= vp.clientWidth + 1) return;
    const centre = pad + active * (sizes.side + sizes.gap) + sizes.gap / 2 + sizes.active / 2;
    vp.scrollTo({ left: centre - vp.clientWidth / 2, behavior: reduced || !centred.current ? "auto" : "smooth" });
    centred.current = true;
  }, [active, sizes, reduced, pieces.length]);

  // drag-to-scroll on pointer devices; native touch swipe already works
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const d = drag.current;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      d.down = true;
      d.moved = false;
      d.x = e.clientX;
      d.left = vp.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!d.down) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 6) d.moved = true;
      if (d.moved) vp.scrollLeft = d.left - dx;
    };
    const onUp = () => {
      d.down = false;
      // let the click that follows a drag through as a no-op
      setTimeout(() => {
        d.moved = false;
      }, 0);
    };
    vp.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      vp.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const piece = pieces[active];
  const g = piece.garment;
  const collection = collectionHref(g);
  const audience = genderLabel(g);
  const hasBackPrint = Boolean(g.backImage);

  // the Front | Back indicator slides between the measured buttons
  // (the Back button's width changes with its "Print" suffix)
  useEffect(() => {
    const el = pillRefs.current[flipped ? 1 : 0];
    if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
  }, [flipped, hasBackPrint]);

  const openInspect = () => {
    // glide the inspected piece to the middle of the rail
    const slot = trackRef.current?.children[active];
    const vp = viewportRef.current;
    if (slot && vp) {
      const s = slot.getBoundingClientRect();
      const v = vp.getBoundingClientRect();
      setCentreShift(Math.round(v.left + v.width / 2 - (s.left + s.width / 2)));
    }
    inspectRef.current = true;
    focusNext.current = "size";
    setSize((s) => s ?? (g.sizes.includes("M") ? "M" : g.sizes[0]));
    setAdded(false);
    setInspect(true);
  };
  const closeInspect = useCallback(() => {
    inspectRef.current = false;
    focusNext.current = "inspect";
    setInspect(false);
  }, []);
  const addToBag = () => {
    if (!size) return;
    add(g.slug, size, 1);
    setAdded(true);
    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setAdded(false), 1600);
  };
  useEffect(() => () => clearTimeout(addedTimer.current), []);

  // Escape steps back out of the studio
  useEffect(() => {
    if (!inspect) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeInspect();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspect, closeInspect]);

  const focusOnMount = (target: "size" | "inspect") => (el: HTMLElement | null) => {
    if (el && focusNext.current === target) {
      focusNext.current = null;
      el.focus({ preventScroll: true });
    }
  };

  // Front | Back is a radiogroup: one tab stop, arrows move the selection
  const onPillKey = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next = !flipped;
    setFlipped(next);
    pillRefs.current[next ? 1 : 0]?.focus();
  };

  return (
    <>
        {/* ——— the rail ——— */}
        <div className="relative mx-auto max-w-7xl">
          {/* brushed-steel bar + wall brackets */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-2 z-10 sm:inset-x-4"
            style={{ top: "calc(var(--rack-active) * 14 / 300 - 4px)" }}
          >
            <div className="rail-bar h-[6px] w-full rounded-full" />
            <span className="rail-bracket -left-1" />
            <span className="rail-bracket -right-1" />
          </div>

          <div
            ref={viewportRef}
            className="no-scrollbar relative cursor-grab touch-pan-x select-none overflow-x-auto overflow-y-visible pb-10 pt-1 active:cursor-grabbing"
          >
            <div ref={trackRef} className="rack-track mx-auto flex w-max items-start">
              {pieces.map((p, i) => (
                <Slot
                  key={p.garment.slug}
                  piece={p}
                  index={i}
                  active={i === active}
                  flipped={flipped}
                  sizes={sizes}
                  reduced={reduced}
                  swayDir={i === active ? 0 : i < active ? -1 : 1}
                  swayTick={swayTick}
                  inspect={inspect}
                  offset={Math.sign(i - active)}
                  centreShift={centreShift}
                  enterDelay={
                    // not keyed off `reduced`: the server can't know it, and CSS already drops .rack-enter under reduced motion
                    entrance === "all" ? i * 55 : i === lineup.start ? null : 120 + Math.abs(i - lineup.start) * 70
                  }
                  onActivate={activate}
                  onFlip={flip}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ——— the stage sheet: name & price | Front/Back & actions | the swing-tag ——— */}
        <div className="mx-auto grid max-w-7xl items-start gap-y-4 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_23rem_minmax(0,1fr)] lg:gap-x-10">
          {/* left: what it is, what it costs */}
          <div className="relative h-[6.75rem] text-center lg:h-[9.5rem] lg:text-left" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={g.slug}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: EASE_OUT }}
                className="absolute inset-0"
              >
                <p className="label text-steel-deep">
                  {audience} <span aria-hidden className="mx-1 text-carbon/25">/</span> {g.category}
                </p>
                <h2 className="display mt-1.5 text-[1.375rem] sm:text-2xl lg:text-[1.875rem]">{g.name}</h2>
                <p className="mt-2 flex items-baseline justify-center gap-2.5 lg:mt-3 lg:justify-start">
                  <span className="price-light text-2xl text-carbon lg:text-[2.6rem]">{formatINR(g.price)}</span>
                  {g.compareAt && <span className="tabular text-sm text-steel-deep line-through">{formatINR(g.compareAt)}</span>}
                </p>
                {/* phones and tablets get the one-line spec; desktop has the full sheet on the right */}
                <p className="mt-1.5 truncate text-xs text-steel-deep lg:hidden">{piece.spec}</p>
              </m.div>
            </AnimatePresence>
          </div>

          {/* centre: where you are on the rail, which side, what next */}
          <div className="flex flex-col items-center">
            <div role="group" aria-label="Pieces on the rail" className="flex items-center gap-1">
              {pieces.map((p, i) => (
                <button
                  key={p.garment.slug}
                  type="button"
                  className="seg"
                  aria-current={i === active ? "true" : undefined}
                  aria-label={`${i + 1} of ${pieces.length}: ${p.garment.name}`}
                  disabled={inspect}
                  onClick={() => activate(i)}
                >
                  <span />
                </button>
              ))}
            </div>

            {/* segmented Front | Back pill — only for pieces photographed from behind */}
            {hasBackPrint ? (
              <div
                role="radiogroup"
                aria-label="Print side"
                onKeyDown={onPillKey}
                className="relative mt-3 inline-flex rounded-full border border-carbon/15 bg-white/60 p-1 backdrop-blur-sm"
              >
                {pill && (
                  <m.span
                    aria-hidden
                    initial={false}
                    animate={{ x: pill.x, width: pill.w }}
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-y-1 left-0 rounded-full bg-carbon"
                  />
                )}
                {(["Front", "Back"] as const).map((side, i) => {
                  const on = (side === "Back") === flipped;
                  return (
                    <button
                      key={side}
                      ref={(el) => {
                        pillRefs.current[i] = el;
                      }}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setFlipped(side === "Back")}
                      className={`label relative z-10 rounded-full px-5 py-2 transition-colors ${
                        on ? `text-alabaster ${pill ? "" : "bg-carbon"}` : "text-carbon-2 hover:text-carbon"
                      }`}
                    >
                      {side}
                      {side === "Back" && hasBackPrint && (
                        <span className={`ml-1.5 text-[0.55rem] ${on ? "text-alabaster/75" : "text-steel-deep"}`}>Print</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="label mt-3 flex h-[2.65rem] items-center text-steel-deep">
                {g.print ? `Printed ${g.print.placements.join(" & ").toLowerCase()}` : g.color}
              </p>
            )}

            {/* browsing ⇄ studio inspect (sizes, add to bag) */}
            <div className="relative mt-5 min-h-[9rem] w-full">
              <AnimatePresence mode="wait" initial={false}>
                {inspect ? (
                  <m.div
                    key="inspect"
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    className="flex flex-col items-center"
                  >
                    <div role="group" aria-label={`Size for ${g.name}`} className="flex flex-wrap justify-center gap-1.5">
                      {g.sizes.map((s) => (
                        <button
                          key={s}
                          ref={size === s ? focusOnMount("size") : undefined}
                          type="button"
                          aria-pressed={size === s}
                          onClick={() => setSize(s)}
                          className="pill label inline-flex size-11 items-center justify-center !px-0"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={addToBag} className="btn btn-carbon mt-3 w-full max-w-[18rem] !py-3.5" aria-live="polite">
                      {added ? `Added — size ${size} ✓` : `Add to bag — ${formatINR(g.price)}`}
                    </button>
                    <div className="mt-3 flex items-center gap-5">
                      <button type="button" onClick={closeInspect} className="label py-2 hover:text-terracotta">
                        ← Back to rack
                      </button>
                      <Link href={`/product/${g.slug}`} className="label link-line">
                        Full details<span className="sr-only">: {g.name}</span>
                      </Link>
                    </div>
                  </m.div>
                ) : (
                  <m.div
                    key="browse"
                    initial={reduced ? false : { opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="flex flex-col items-center"
                  >
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        aria-label="Previous piece"
                        onClick={() => activate((active + pieces.length - 1) % pieces.length)}
                        className="btn btn-ghost size-11 !p-0"
                      >
                        ←
                      </button>
                      <button ref={focusOnMount("inspect")} type="button" onClick={openInspect} className="btn btn-carbon whitespace-nowrap !px-6">
                        Take a closer look<span className="sr-only">: {g.name}</span>
                      </button>
                      <button
                        type="button"
                        aria-label="Next piece"
                        onClick={() => activate((active + 1) % pieces.length)}
                        className="btn btn-ghost size-11 !p-0"
                      >
                        →
                      </button>
                    </div>
                    <Link href={collection} className="label link-line mt-4">
                      {audience === "Unisex" ? "Shop the collection" : `Shop all ${audience.toLowerCase()}'s`}
                    </Link>
                    <p className="serif-note mt-4 text-sm text-steel-deep">
                      <span className="[@media(hover:none)]:hidden">Hover a hanger · click to flip it · drag to browse</span>
                      <span className="hidden [@media(hover:none)]:inline">Tap a hanger · tap again to flip · swipe to browse</span>
                    </p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* right: the swing-tag (desktop) */}
          <div className="relative hidden h-[9.5rem] lg:block">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={g.slug}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: EASE_OUT, delay: reduced ? 0 : 0.04 }}
                className="absolute inset-0 flex justify-end"
              >
                <SpecSheet garment={g} className="w-full max-w-[22rem] gap-y-4" />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="micro mx-auto mt-2 max-w-7xl px-4 text-center text-steel-deep sm:px-6">
          {site.payments.join(" · ")} <span aria-hidden className="mx-1.5 text-carbon/25">|</span> Free shipping over {formatINR(site.freeShippingOver)}{" "}
          <span aria-hidden className="mx-1.5 text-carbon/25">|</span> {site.returnsWindowDays}-day exchanges
        </p>
    </>
  );
}

/* ———————————————————————————— filters + rail ———————————————————————————— */

const FILTERS: [RackFilter, string][] = [
  ["all", "All"],
  ["men", "Men"],
  ["women", "Women"],
];

/**
 * The hero: All | Men | Women pills over the rail. Each filter hangs its own lineup;
 * switching re-hangs the rail so every piece drops onto it in turn.
 */
export default function GarmentRack() {
  const [filter, setFilter] = useState<RackFilter>("all");
  const [changed, setChanged] = useState(false);
  const drop = currentDrop();

  return (
    <LazyMotion features={loadMotionFeatures}>
      <div className="rack">
        <div className="mx-auto mb-2 grid max-w-7xl items-center gap-2 px-4 sm:px-6 lg:mb-3 lg:grid-cols-[1fr_auto_1fr]">
          <p className="label flex items-center justify-center gap-2 text-steel-deep lg:justify-start">
            <span aria-hidden className="size-1.5 rounded-full bg-terracotta" />
            <span className="text-carbon">
              {drop.code} — {drop.name}
            </span>
            <span aria-hidden className="text-carbon/25">/</span> On the rail now
          </p>
          <div role="group" aria-label="Show on the rack" className="flex justify-center gap-2">
            {FILTERS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => {
                  if (value === filter) return;
                  setFilter(value);
                  setChanged(true);
                }}
                className="pill label px-4 py-1.5"
              >
                {label}
              </button>
            ))}
          </div>
          <p className="serif-note hidden text-right text-base text-steel-deep lg:block">
            {drop.pieces} pieces for him and her. Printed in Bengaluru.
          </p>
        </div>
        <Rail key={filter} lineup={RACKS[filter]} entrance={changed ? "all" : "siblings"} />
      </div>
    </LazyMotion>
  );
}
