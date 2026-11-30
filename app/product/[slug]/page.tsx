import type { Metadata } from "next";
import Link from "next/link";
import IntentLink from "@/components/IntentLink";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Colorways from "@/components/Colorways";
import FlipCard from "@/components/FlipCard";
import GarmentViewer from "@/components/GarmentViewer";
import JsonLd from "@/components/JsonLd";
import PrintSpec from "@/components/PrintSpec";
import PurchasePanel from "@/components/PurchasePanel";
import Reveal from "@/components/Reveal";
import { collectionHref, colorways, formatINR, garments, genderLabel, getGarment, related } from "@/content/garments";
import { getDrop } from "@/content/drops";
import { site } from "@/content/site";

/**
 * Every real path is in generateStaticParams. 'navigation' makes an unlisted path wait for its
 * complete render instead of streaming a shell, so notFound() still answers with a real 404.
 */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return garments.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGarment(slug);
  if (!g) return {};
  return {
    title: `${g.name} — ${g.color}`,
    description: g.description,
    alternates: { canonical: `/product/${g.slug}` },
  };
}

/** The page shell renders at once; the product streams in behind it (every slug is prebuilt, so it's instant). */
export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <Product params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-24 pt-14 sm:px-6 md:grid-cols-2 lg:gap-16" aria-hidden>
      <div className="aspect-[4/5] animate-pulse bg-alabaster-2" />
      <div className="space-y-4 pt-4">
        <div className="h-3 w-32 bg-alabaster-2" />
        <div className="h-12 w-3/4 bg-alabaster-2" />
        <div className="h-8 w-28 bg-alabaster-2" />
      </div>
    </div>
  );
}

async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGarment(slug);
  if (!g) notFound();

  const collection = collectionHref(g);
  const collectionLabel = g.gender === "unisex" ? "New arrivals" : genderLabel(g);
  const others = related(g);
  const drop = getDrop(g.drop);
  const waitlist = g.status === "waitlist";

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${g.name} — ${g.color}`,
    description: g.description,
    sku: g.slug,
    brand: { "@type": "Brand", name: site.name },
    category: g.category,
    material: g.fabric,
    image: [g.frontImage, g.backImage].filter(Boolean),
    url: `${site.url}/product/${g.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: g.price,
      url: `${site.url}/product/${g.slug}`,
      availability: waitlist ? "https://schema.org/PreOrder" : g.badge === "low-stock" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
      },
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 md:pb-20">
      <JsonLd data={productLd} />
      <nav aria-label="Breadcrumb" className="label text-steel-deep">
        <ol className="flex flex-wrap gap-1.5">
          <li>
            <IntentLink href="/" className="hover:text-terracotta">
              Home
            </IntentLink>
            <span aria-hidden> /</span>
          </li>
          <li>
            <Link href={collection} className="hover:text-terracotta">
              {collectionLabel}
            </Link>
            <span aria-hidden> /</span>
          </li>
          <li aria-current="page" className="text-carbon">
            {g.name}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <GarmentViewer garment={g} />

        <div className="md:pt-2">
          <p className="label flex flex-wrap items-center gap-2 text-steel-deep">
            {genderLabel(g)} <span aria-hidden className="text-carbon/25">/</span> {g.category}
            <span aria-hidden className="text-carbon/25">·</span>
            <span className={waitlist ? "text-cobalt" : "text-terracotta"}>
              {drop?.code} — {drop?.name}
            </span>
          </p>
          <h1 className="display mt-3 text-[2.4rem] [overflow-wrap:anywhere] sm:text-5xl md:text-[2.25rem] lg:text-[2.75rem] xl:text-[3.5rem]">{g.name}</h1>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="price-light text-[2.25rem] text-carbon lg:text-[2.75rem]">{formatINR(g.price)}</span>
            {g.compareAt && <span className="tabular text-base text-steel-deep line-through">{formatINR(g.compareAt)}</span>}
            <span className="text-xs text-steel-deep">incl. GST · {waitlist ? `lands ${new Date(drop!.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" })}` : `free shipping over ${formatINR(site.freeShippingOver)}`}</span>
          </p>
          <p className="prose-editorial mt-6 max-w-md !text-base">{g.description}</p>

          <Colorways garment={g} className="mt-8" />
          {colorways(g).length < 2 && (
            <p className="label mt-8">
              Colour <span className="font-normal normal-case tracking-normal text-steel-deep">— {g.color}</span>
            </p>
          )}

          <PurchasePanel garment={g} />
          <PrintSpec garment={g} />
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-24 border-t hairline pt-14 md:mt-32" aria-labelledby="related-heading">
          <Reveal className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="label text-steel-deep">You might also wear</p>
              <h2 id="related-heading" className="display display-md mt-2">
                Runs in the same crowd
              </h2>
            </div>
            <Link href={collection} className="label link-line shrink-0">
              View all
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-4 md:grid-cols-4">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <FlipCard garment={p} showDrop />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
