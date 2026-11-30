import { keySpecs, type Garment } from "@/content/garments";

interface SpecSheetProps {
  garment: Garment;
  /** grid columns: 1 stacks the facts (stage sidebars), 2 pairs them (product page, quick view) */
  columns?: 1 | 2 | 4;
  className?: string;
}

/** The swing-tag: four facts, label over value. Every word comes from the catalogue. */
export default function SpecSheet({ garment, columns = 2, className = "" }: SpecSheetProps) {
  const cols = columns === 1 ? "grid-cols-1" : columns === 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2";
  return (
    <dl className={`spec-sheet ${cols} ${className}`}>
      {keySpecs(garment).map(({ label, value, note }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {label === "Print" && (
              <span
                aria-hidden
                className="mr-1.5 inline-block size-2.5 rounded-full border border-carbon/20 align-[-1px]"
                style={{ background: garment.print.inkHex }}
              />
            )}
            {value}
            {note && <small>{note}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The "+" glyph used on round add buttons. */
export function PlusIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
      <path d="M8 2.5v11M2.5 8h11" />
    </svg>
  );
}
