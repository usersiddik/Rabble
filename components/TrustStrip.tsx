import { formatINR } from "@/content/garments";
import { site } from "@/content/site";

const icon = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);

/** Four promises in one quiet row — every fact comes from `content/site.ts`. */
export default function TrustStrip() {
  const points = [
    {
      title: "Pan-India delivery",
      line: `Free over ${formatINR(site.freeShippingOver)} · metros in ${site.deliveryMetroDays} days`,
      icon: icon(
        <>
          <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
          <circle cx="7" cy="17.5" r="1.6" />
          <circle cx="17" cy="17.5" r="1.6" />
        </>,
      ),
    },
    {
      title: `${site.returnsWindowDays}-day exchanges`,
      line: "Swap sizes over WhatsApp",
      icon: icon(
        <>
          <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" />
          <path d="M18 3v4h-4M6 21v-4h4" />
        </>,
      ),
    },
    {
      title: "Pay how you like",
      line: site.payments.join(" · "),
      icon: icon(
        <>
          <rect x="3" y="6" width="18" height="12" rx="1.5" />
          <path d="M3 10h18M7 15h3" />
        </>,
      ),
    },
    {
      title: `Printed in ${site.city}`,
      line: "Custom tees from one piece",
      icon: icon(
        <>
          <path d="M8 4 4 6.5 5.5 10 8 9v11h8V9l2.5 1L20 6.5 16 4a4 4 0 0 1-8 0z" />
        </>,
      ),
    },
  ];

  return (
    <section aria-label="Delivery, exchanges and payment" className="border-y hairline bg-alabaster-2">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {points.map((p) => (
          <li key={p.title} className="flex items-center gap-4">
            {p.icon}
            <span>
              <span className="label block text-carbon">{p.title}</span>
              <span className="mt-0.5 block text-xs text-steel-deep">{p.line}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
