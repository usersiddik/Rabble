import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CollectionView from "@/components/CollectionView";
import JsonLd from "@/components/JsonLd";
import { byGender, newArrivals, type Garment } from "@/content/garments";
import { site } from "@/content/site";
import type { PhotoId } from "@/content/photos";

interface CollectionConfig {
  title: string;
  tagline: string;
  blurb: string;
  garments: () => Garment[];
  cover?: { id: PhotoId; position?: string };
}

const COLLECTIONS: Record<string, CollectionConfig> = {
  men: {
    title: "Men",
    tagline: "Make a scene.",
    blurb: "Printed tees, oversized and classic, with something to say on the front, the back or both. Everything here goes with everything else — that's the whole trick.",
    garments: () => byGender("men"),
    cover: { id: "men-cover", position: "50% 40%" },
  },
  women: {
    title: "Women",
    tagline: "Start something.",
    blurb: "Dresses from our partner label, printed tees cut for her — oversized, baby and everything between. Pieces with colour and somewhere to be.",
    garments: () => byGender("women"),
    cover: { id: "women-cover", position: "50% 35%" },
  },
  "new-arrivals": {
    title: "New arrivals",
    tagline: "Fresh off the rack.",
    blurb: "Everything from Drop 01, newest first, with Drop 02 on the way. Small drops sell through — hesitation is expensive.",
    garments: () => newArrivals(),
  },
};

/**
 * Every real path is in generateStaticParams. 'navigation' makes an unlisted path wait for its
 * complete render instead of streaming a shell, so notFound() still answers with a real 404.
 */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return Object.keys(COLLECTIONS).map((collection) => ({ collection }));
}

export async function generateMetadata({ params }: { params: Promise<{ collection: string }> }): Promise<Metadata> {
  const { collection } = await params;
  const config = COLLECTIONS[collection];
  if (!config) return {};
  return {
    title: config.title,
    description: config.blurb,
    alternates: { canonical: `/${collection}` },
  };
}

/** The shell paints at once; the collection streams in behind it (all three are prebuilt). */
export default function CollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[70vh] max-w-7xl px-4 pt-14 sm:px-6" aria-hidden><div className="h-16 w-64 animate-pulse bg-alabaster-2" /></div>}>
      <Collection params={params} />
    </Suspense>
  );
}

async function Collection({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const config = COLLECTIONS[collection];
  if (!config) notFound();

  const items = config.garments();
  const listLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${config.title} — ${site.name}`,
    url: `${site.url}/${collection}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${site.url}/product/${g.slug}`,
        name: g.name,
      })),
    },
  };

  return (
    <>
      <JsonLd data={listLd} />
      <CollectionView title={config.title} tagline={config.tagline} blurb={config.blurb} garments={items} cover={config.cover} />
    </>
  );
}
