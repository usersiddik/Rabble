"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useDialog } from "@/lib/useDialog";
import { formatINR } from "@/content/garments";
import { site } from "@/content/site";
import GarmentCutout from "./GarmentCutout";

export default function BagDrawer() {
  const { lines, count, subtotal, drawerOpen, closeDrawer, remove, setQty, lastAdded } = useCart();
  const panelRef = useDialog<HTMLDivElement>(drawerOpen, closeDrawer);

  if (!drawerOpen) return null;

  const remaining = site.freeShippingOver - subtotal;
  const progress = Math.min(1, subtotal / site.freeShippingOver);
  const just = lastAdded && lines.find((l) => l.slug === lastAdded.slug && l.size === lastAdded.size);

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Close bag" tabIndex={-1} onClick={closeDrawer} className="absolute inset-0 bg-carbon/40" style={{ animation: "fade-in 0.25s both" }} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-alabaster shadow-[var(--shadow-float)] outline-none"
        style={{ animation: "drawer-in 0.45s var(--ease-out) both" }}
      >
        <div className="flex items-center justify-between border-b hairline px-5 py-4 sm:px-6">
          <h2 id="bag-title" className="display text-lg">
            Your bag <span className="tabular align-top text-xs text-steel-deep">({count})</span>
          </h2>
          <button type="button" onClick={closeDrawer} className="label -mr-2 px-2 py-2 hover:text-terracotta">
            Close
          </button>
        </div>

        {/* what just happened: the line that was added, confirmed in words */}
        {just && (
          <p role="status" className="flex items-center gap-2 bg-carbon px-5 py-2.5 text-xs text-alabaster sm:px-6" style={{ animation: "panel-down 0.4s var(--ease-out) both" }}>
            <svg viewBox="0 0 16 16" className="size-3.5 text-alabaster" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path className="draw-check" d="M3 8.5l3.2 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Added — {just.product.name}, size {just.size}
          </p>
        )}

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="display text-2xl">Suspiciously quiet.</p>
            <p className="max-w-xs text-sm text-carbon-2">Drop 01 is live and the one-run prints don&rsquo;t wait around.</p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              <Link href="/men" onClick={closeDrawer} className="btn btn-carbon">
                Shop men
              </Link>
              <Link href="/women" onClick={closeDrawer} className="btn btn-ghost">
                Shop women
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* free-shipping meter */}
            <div className="border-b hairline px-5 py-3.5 sm:px-6">
              <p className="text-xs text-carbon-2">
                {remaining > 0 ? (
                  <>
                    <span className="tabular font-semibold text-carbon">{formatINR(remaining)}</span> away from free shipping
                  </>
                ) : (
                  "Free shipping unlocked."
                )}
              </p>
              <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-carbon/10" aria-hidden>
                <div className="h-full origin-left rounded-full bg-terracotta transition-transform duration-700 ease-[var(--ease-out)]" style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>

            <ul className="flex-1 divide-y hairline overflow-y-auto px-5 sm:px-6">
              {lines.map((line) => (
                <li key={`${line.slug}-${line.size}`} className="flex gap-4 py-5">
                  <Link href={`/product/${line.slug}`} onClick={closeDrawer} className="studio relative h-28 w-[5.5rem] shrink-0 p-1.5">
                    <GarmentCutout garment={line.product} side="front" hanger={false} alt="" className="h-full w-full" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link href={`/product/${line.slug}`} onClick={closeDrawer} className="block truncate text-sm font-semibold hover:text-terracotta">
                          {line.product.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-steel-deep">
                          {line.product.color} · Size {line.size}
                        </p>
                      </div>
                      <p className="tabular shrink-0 text-sm">{formatINR(line.product.price * line.qty)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border hairline">
                        <button type="button" aria-label={`Decrease quantity of ${line.product.name}`} onClick={() => (line.qty > 1 ? setQty(line.slug, line.size, line.qty - 1) : remove(line.slug, line.size))} className="flex size-9 items-center justify-center text-sm hover:text-terracotta">
                          −
                        </button>
                        <span className="tabular w-5 text-center text-xs font-medium" aria-label={`Quantity ${line.qty}`}>
                          {line.qty}
                        </span>
                        <button type="button" aria-label={`Increase quantity of ${line.product.name}`} onClick={() => setQty(line.slug, line.size, line.qty + 1)} className="flex size-9 items-center justify-center text-sm hover:text-terracotta">
                          +
                        </button>
                      </div>
                      <button type="button" onClick={() => remove(line.slug, line.size)} className="py-2 text-xs text-steel-deep underline underline-offset-2 hover:text-terracotta">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t hairline px-5 py-5 sm:px-6">
              <div className="flex items-baseline justify-between">
                <span className="label">Subtotal</span>
                <span className="tabular text-xl font-semibold">{formatINR(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-steel-deep">Inclusive of GST. {site.payments.join(", ")} at checkout.</p>
              <Link href="/bag" onClick={closeDrawer} className="btn btn-carbon mt-4 w-full !py-4">
                Review &amp; checkout
              </Link>
              <button type="button" onClick={closeDrawer} className="label mt-3 w-full py-2 text-center text-steel-deep hover:text-carbon">
                Keep shopping
              </button>
              <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 border-t hairline pt-3 text-[0.7rem] text-steel-deep">
                <li>{site.returnsWindowDays}-day returns</li>
                <li>Exchanges over WhatsApp</li>
                <li>Ships from {site.city}</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
