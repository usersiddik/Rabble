"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import GarmentRender from "./GarmentRender";
import { site } from "@/content/site";

/* ———————————————————— the options ———————————————————— */

const COLOURS = [
  { name: "Black", body: "#161616", shade: "#0a0a0a" },
  { name: "White", body: "#f4f4f1", shade: "#dcdcd6" },
  { name: "Off-white", body: "#ece5d6", shade: "#d6cdb9" },
  { name: "Navy", body: "#1e2842", shade: "#141b2e" },
  { name: "Maroon", body: "#6a1f2b", shade: "#4c141d" },
] as const;

const FITS = [
  { name: "Oversized", note: "Dropped shoulder, boxy" },
  { name: "Classic", note: "Regular, true to size" },
  { name: "Baby tee", note: "Fitted and cropped" },
] as const;

/**
 * Where the artwork sits, in the 300×440 render's own units (the tee body runs x 78–222).
 * The preview places the upload in this box; the request names it in words.
 */
const PLACEMENTS = [
  { name: "Front centre", side: "front", box: { x: 104, y: 134, w: 92, h: 112 } },
  { name: "Left chest", side: "front", box: { x: 160, y: 128, w: 32, h: 32 } },
  { name: "Full back", side: "back", box: { x: 94, y: 124, w: 112, h: 160 } },
] as const;

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const MAX_MB = 15;

type Placement = (typeof PLACEMENTS)[number];

/**
 * Custom tee: upload artwork, see it on the tee, pick colour, fit, placement, sizes,
 * then send the request — WhatsApp or email, with everything filled in. Nothing is
 * uploaded to a server: the preview lives in the browser, and the file goes with the message.
 */
export default function CustomTeeBuilder() {
  const uid = useId();
  const [art, setArt] = useState<{ url: string; name: string } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [colour, setColour] = useState<(typeof COLOURS)[number]>(COLOURS[0]);
  const [fit, setFit] = useState<(typeof FITS)[number]>(FITS[0]);
  const [placement, setPlacement] = useState<Placement>(PLACEMENTS[0]);
  const [qty, setQty] = useState<Record<string, number>>({ M: 1 });
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [missing, setMissing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  // the preview URL is the browser's own; free it when replaced or on leaving
  useEffect(() => () => (art ? URL.revokeObjectURL(art.url) : undefined), [art]);

  const take = (file: File | undefined) => {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) {
      setFileError("PNG, JPG, WebP or SVG, please.");
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setFileError(`Keep it under ${MAX_MB} MB — send the full-size file in the chat afterwards.`);
      return;
    }
    setFileError(null);
    setMissing(false);
    setArt({ url: URL.createObjectURL(file), name: file.name });
  };

  const total = Object.values(qty).reduce((a, b) => a + b, 0);
  const sizesLine = SIZES.filter((s) => qty[s]).map((s) => `${s} × ${qty[s]}`).join(", ");

  const message = useMemo(
    () =>
      [
        `Hi ${site.name} — a custom tee request.`,
        "",
        `Fit: ${fit.name}`,
        `Colour: ${colour.name}`,
        `Print: ${placement.name}`,
        `Sizes: ${sizesLine || "—"} (${total} ${total === 1 ? "tee" : "tees"})`,
        notes.trim() ? `Notes: ${notes.trim()}` : null,
        name.trim() ? `Name: ${name.trim()}` : null,
        "",
        art ? `Artwork: ${art.name} (attaching it next)` : "Artwork: attaching it next",
      ]
        .filter((l) => l !== null)
        .join("\n"),
    [fit, colour, placement, sizesLine, total, notes, name, art],
  );

  const send = (via: "whatsapp" | "email") => {
    if (!art || total === 0) {
      setMissing(true);
      return;
    }
    const href =
      via === "whatsapp"
        ? `${site.whatsapp.url}?text=${encodeURIComponent(message)}`
        : `mailto:${site.email}?subject=${encodeURIComponent("Custom tee request")}&body=${encodeURIComponent(message)}`;
    window.open(href, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const box = placement.box;
  const light = colour.name === "White" || colour.name === "Off-white";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
      {/* ——— the preview ——— */}
      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="grain grain-light relative aspect-[4/5] overflow-hidden bg-[#ebeae4]">
          <div aria-hidden className="disc w-[82%] !top-[50%]" />
          <div className="absolute inset-[5%]">
            <div className="relative mx-auto aspect-[300/440] h-full">
              <GarmentRender kind="tee" view={placement.side} body={colour.body} shade={colour.shade} hanger className="garment-shadow absolute inset-0 h-full w-full" title={`${colour.name} ${fit.name.toLowerCase()} tee, ${placement.side}`} />
              {art && (
                // eslint-disable-next-line @next/next/no-img-element -- a local object URL, not a remote asset
                <img
                  key={art.url + placement.name}
                  src={art.url}
                  alt={`Your artwork, ${placement.name.toLowerCase()}`}
                  className="stage-in absolute object-contain"
                  style={{
                    left: `${(box.x / 300) * 100}%`,
                    top: `${(box.y / 440) * 100}%`,
                    width: `${(box.w / 300) * 100}%`,
                    height: `${(box.h / 440) * 100}%`,
                    mixBlendMode: light ? "multiply" : "normal",
                  }}
                />
              )}
              {!art && (
                <span
                  aria-hidden
                  className={`micro absolute flex items-center justify-center border border-dashed text-center ${light ? "border-carbon/30 text-carbon/45" : "border-alabaster/40 text-alabaster/60"}`}
                  style={{ left: `${(box.x / 300) * 100}%`, top: `${(box.y / 440) * 100}%`, width: `${(box.w / 300) * 100}%`, height: `${(box.h / 440) * 100}%` }}
                >
                  {placement.name === "Left chest" ? "" : "Your art here"}
                </span>
              )}
            </div>
          </div>
          <p className="micro absolute left-4 top-4 text-steel-deep">Preview — {placement.side}</p>
          <p className="micro absolute bottom-4 right-4 text-steel-deep">
            {colour.name} · {fit.name}
          </p>
        </div>
        <p className="mt-3 text-xs text-steel-deep">The preview shows placement and scale, not colour accuracy. We send a proof before anything is printed.</p>
      </div>

      {/* ——— the choices ——— */}
      <form
        className="space-y-9"
        onSubmit={(e) => {
          e.preventDefault();
          send("whatsapp");
        }}
      >
        {/* 01 artwork */}
        <fieldset>
          <legend className="label flex items-baseline gap-3">
            <span className="tabular text-steel-deep">01</span> Your artwork
          </legend>
          <label
            htmlFor={`${uid}-file`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              take(e.dataTransfer.files?.[0]);
            }}
            className={`mt-4 flex cursor-pointer items-center gap-4 rounded-[var(--radius-xs)] border border-dashed px-5 py-5 transition-colors ${
              dragging ? "border-carbon bg-alabaster-2" : missing && !art ? "border-terracotta" : "border-carbon/25 hover:border-carbon"
            }`}
          >
            <span aria-hidden className="btn-round !size-11 shrink-0">
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 11V3M4.5 6.5 8 3l3.5 3.5M3 13h10" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{art ? art.name : "Upload or drop your design"}</span>
              <span className="block text-xs text-steel-deep">{art ? "Tap to replace" : `PNG with a transparent background works best · JPG, WebP, SVG · up to ${MAX_MB} MB`}</span>
            </span>
          </label>
          <input ref={fileRef} id={`${uid}-file`} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="sr-only" onChange={(e) => take(e.target.files?.[0])} />
          {fileError && (
            <p role="alert" className="mt-2 text-xs font-medium text-terracotta">
              {fileError}
            </p>
          )}
        </fieldset>

        {/* 02 tee */}
        <fieldset>
          <legend className="label flex items-baseline gap-3">
            <span className="tabular text-steel-deep">02</span> The tee
          </legend>
          <div role="radiogroup" aria-label="Fit" className="mt-4 grid grid-cols-3 gap-2">
            {FITS.map((f) => (
              <button key={f.name} type="button" role="radio" aria-checked={fit.name === f.name} onClick={() => setFit(f)} className="pill !rounded-[var(--radius-xs)] px-3 py-3 text-left">
                <span className="block text-sm font-semibold">{f.name}</span>
                <span className="block text-[0.7rem] opacity-70">{f.note}</span>
              </button>
            ))}
          </div>
          <p className="label mt-6">
            Colour <span className="font-normal normal-case tracking-normal text-steel-deep">— {colour.name}</span>
          </p>
          <div role="radiogroup" aria-label="Colour" className="mt-3 flex flex-wrap gap-2">
            {COLOURS.map((c) => (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={colour.name === c.name}
                onClick={() => setColour(c)}
                title={c.name}
                className={`flex size-11 items-center justify-center rounded-full border transition-colors ${colour.name === c.name ? "border-carbon" : "border-transparent hover:border-carbon/30"}`}
              >
                <span className="block size-8 rounded-full border border-carbon/15 shadow-[inset_0_-3px_6px_rgb(0_0_0/0.12)]" style={{ background: c.body }} />
                <span className="sr-only">{c.name}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {/* 03 placement */}
        <fieldset>
          <legend className="label flex items-baseline gap-3">
            <span className="tabular text-steel-deep">03</span> Where it goes
          </legend>
          <div role="radiogroup" aria-label="Print placement" className="mt-4 flex flex-wrap gap-2">
            {PLACEMENTS.map((p) => (
              <button key={p.name} type="button" role="radio" aria-checked={placement.name === p.name} onClick={() => setPlacement(p)} className="pill label px-4 py-2.5">
                {p.name}
              </button>
            ))}
          </div>
        </fieldset>

        {/* 04 sizes */}
        <fieldset>
          <legend className="label flex items-baseline gap-3">
            <span className="tabular text-steel-deep">04</span> Sizes &amp; quantity
          </legend>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {SIZES.map((s) => {
              const n = qty[s] ?? 0;
              return (
                <div key={s} className={`rounded-[var(--radius-xs)] border px-2 py-2 text-center transition-colors ${n ? "border-carbon" : "hairline"}`}>
                  <p className="label">{s}</p>
                  <div className="mt-1.5 flex items-center justify-center gap-1">
                    <button type="button" aria-label={`One fewer ${s}`} onClick={() => setQty((q) => ({ ...q, [s]: Math.max(0, n - 1) }))} className="flex size-7 items-center justify-center rounded-full hover:bg-alabaster-2">
                      −
                    </button>
                    <span className="tabular w-5 text-sm font-semibold" aria-live="polite">
                      {n}
                    </span>
                    <button type="button" aria-label={`One more ${s}`} onClick={() => setQty((q) => ({ ...q, [s]: Math.min(99, n + 1) }))} className="flex size-7 items-center justify-center rounded-full hover:bg-alabaster-2">
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-steel-deep">
            {total} {total === 1 ? "tee" : "tees"} · ordering for a team, a band or a wedding? Put the full size split here.
          </p>
        </fieldset>

        {/* 05 notes */}
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="label mb-4 flex items-baseline gap-3">
            <span className="tabular text-steel-deep">05</span> Anything else
          </legend>
          <label className="block sm:col-span-2">
            <span className="sr-only">Notes</span>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Deadline, print size, a second design for the back…" className="w-full rounded-[var(--radius-xs)] border hairline bg-transparent px-4 py-3 text-sm placeholder:text-steel-deep focus:border-carbon focus:outline-none" />
          </label>
          <label className="block sm:col-span-2">
            <span className="sr-only">Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" className="w-full rounded-full border hairline bg-transparent px-5 py-3 text-sm placeholder:text-steel-deep focus:border-carbon focus:outline-none" />
          </label>
        </fieldset>

        {/* send */}
        <div className="border-t hairline pt-7">
          {missing && (
            <p role="alert" className="mb-3 text-xs font-medium text-terracotta">
              {!art ? "Add your artwork first — the preview needs something to show." : "Pick at least one size."}
            </p>
          )}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button type="submit" className="btn btn-carbon flex-1 !py-4">
              Send on WhatsApp
            </button>
            <button type="button" onClick={() => send("email")} className="btn btn-ghost flex-1 !py-4">
              Send by email
            </button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-steel-deep">
            {sent ? (
              <span role="status" className="text-carbon">
                Your message is ready in the new tab — attach <strong>{art?.name}</strong> before you send it.
              </span>
            ) : (
              <>Opens a message with your choices filled in. Attach the artwork file in the chat. We reply with a price and a proof before anything is printed.</>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
