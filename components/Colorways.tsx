import Link from "next/link";
import { colorways, type Garment } from "@/content/garments";

interface ColorwaysProps {
  garment: Garment;
  /** "pick" links each swatch to its product page; "dots" is a quiet, decorative hint for cards */
  mode?: "pick" | "dots";
  /** quick view and other in-place pickers swap the piece instead of navigating */
  onPick?: (g: Garment) => void;
  className?: string;
}

const swatch = (g: Garment) => ({ background: g.art.colors.body });

/** Colour swatches for a piece that comes in more than one colourway. Renders nothing otherwise. */
export default function Colorways({ garment, mode = "pick", onPick, className = "" }: ColorwaysProps) {
  const ways = colorways(garment);
  if (ways.length < 2) return null;

  if (mode === "dots") {
    return (
      <span className={`inline-flex items-center gap-1 ${className}`} aria-label={`${ways.length} colourways`} role="img">
        {ways.map((g) => (
          <span key={g.slug} className="size-2 rounded-full border border-carbon/20" style={swatch(g)} />
        ))}
      </span>
    );
  }

  return (
    <div className={className}>
      <p className="label">
        Colour <span className="font-normal normal-case tracking-normal text-steel-deep">— {garment.color}</span>
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {ways.map((g) => {
          const current = g.slug === garment.slug;
          const label = `${g.color}${g.status === "waitlist" ? " (Drop 02 waitlist)" : ""}${g.gender !== garment.gender ? ` — ${g.gender === "women" ? "women's" : "men's"} cut` : ""}`;
          const dot = (
            <span className="block size-7 rounded-full border border-carbon/15 shadow-[inset_0_-3px_6px_rgb(0_0_0/0.12)]" style={swatch(g)} />
          );
          const ring = `flex size-10 items-center justify-center rounded-full border transition-colors ${
            current ? "border-carbon" : "border-transparent hover:border-carbon/30"
          }`;
          return (
            <li key={g.slug}>
              {current ? (
                <span className={ring} aria-current="true" title={label}>
                  {dot}
                  <span className="sr-only">{label}, selected</span>
                </span>
              ) : onPick ? (
                <button type="button" className={ring} onClick={() => onPick(g)} title={label}>
                  {dot}
                  <span className="sr-only">Switch to {label}</span>
                </button>
              ) : (
                <Link href={`/product/${g.slug}`} className={ring} title={label}>
                  {dot}
                  <span className="sr-only">See it in {label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
