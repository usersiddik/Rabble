# RABBLE — noise you can wear

Storefront for RABBLE, a printed apparel label from Bengaluru: printed tees for men and women, dresses from a partner label, and custom tees printed to order. Next.js 16 App Router, Tailwind v4, Framer Motion on the homepage only (rack hero + showcase), lazy-loaded features.

```bash
npm install
cp .env.example .env.local   # optional: Resend keys for the waitlist
npm run dev
```

- `/` kept short: the wordmark hero, three ways in (Men / Women / Custom), best of, for her, the rail, the promises
- `/custom` custom tees: upload artwork, see it on the tee, pick fit, colour, placement and sizes, send the request by WhatsApp or email
- `/brand` living style guide (tokens in `app/globals.css`)
- `/about` manifesto
- `/men`, `/women`, `/new-arrivals` collections (`?category=tees|sweats-hoods|jackets` picks a filter, on arrival and on later links to the same page); tee cards turn to their back print on hover; every card's round **+** opens the quick view
- `/product/[slug]` garment viewer on the stage disc, colourways, sizes, print spec, size guide
- `/drop` countdown and per-piece notify
- `/lookbook` editorial chapters
- `/shipping-returns`, `/exchanges`, `/size-help`, `/faq`, `/privacy`, `/terms`

Content lives in `content/`; see `docs/README.md` for the content model and screenshots per area.

## Photography and the catalogue

- **The catalogue is a sample.** `content/garments.ts` holds 24 placeholder pieces (₹499–999) written around stock photos so the store can be designed and tested. Replace names, prices and fabrics with the real range before launch.
- **Photos** live in `public/images/` (WebP) and are typed in `content/photos.ts`; every page refers to them by key. All are Unsplash License; sources in `docs/IMAGE-CREDITS.md`. Swap a file and its entry when the real shoot lands.
- **Three kinds of product image**: a *cutout* (`frontImage` / `backImage`, background removed — the rack, stages and cards hang these; `hanger: true` means it hangs by its own hanger), a full-frame *photo* of the piece (`photo`, plus `gallery`), and the procedural render as a fallback.
- **The rack tees are mockups**: RABBLE's own artwork printed onto real blank-tee photos, front and back. Pieces only photographed from the front never offer a "Back" view — nothing draws a back it hasn't seen.
- **Editorial photos** (showcase, women's edit, covers, lookbook, manifesto, custom) are mood images, never presented as a specific product.

## Design language

Two registers of type, one stage.

- **Loud** — Archivo Expanded 800, uppercase (`.display`): the brand talking. Headlines, product names on lists and pages.
- **Quiet** — Archivo 300 (`.title-light`, `.price-light`): the facts. Prices everywhere, product names on the back-print stage.
- **The stage disc** (`.disc`, `.disc--soft`): a pale spotlight behind whichever garment is being looked at — the active hanger, a hovered card, the product viewer, the quick view.
- **The swing-tag** (`<SpecSheet>` / `.spec-sheet`): label over value, four facts drawn from the catalogue by `keySpecs()` — fit, fabric, print, run.
- **Segmented bars** (`.seg`): where you are in a sequence (the rail, the back-print stage). Each bar is a button.
- **The round +** (`.btn-round`): the one action a product surface always offers. Visible on touch, not hover-only.

Header: Men · Women · **Collections** (a panel: the drops, by-piece links for men and women, the story) · Drop 02, with a bag pill that shows the subtotal. Phones get a full-screen menu. Every dialog (bag, quick view, size guide, menu) shares `lib/useDialog.ts`: focus in, Tab trapped, Escape out, focus back.

Colourways are catalogue entries that share a name (`colorways()` in `content/garments.ts`) — add a colour by adding an entry.

`/product/[slug]` and `/[collection]` await `params` inside `<Suspense>` and export `ensureStatic = "navigation"`, so listed paths are fully prerendered and an unknown slug still answers with a real 404.

## Garment rack ("On the rail")

`components/GarmentRack.tsx` — a full-width brushed-steel rail of catalogue pieces on wooden hangers, with **All | Men | Women** pills above it. Each filter hangs its own lineup; switching re-hangs the rail so the pieces drop on one by one (on first load only the neighbours of the hero piece do, so the hero paints at once).

- Inactive pieces hang in a compressed side profile (`rotateY(55deg) scaleX(0.55)` with crossfaded edge-on shading). Hover or tap one and it springs to the front (`stiffness 140, damping 20, mass 0.8`); neighbours glide apart with a hook-pivoted pendulum sway that settles to 0°.
- **Front | Back** (a radiogroup — arrow keys move it) or a second tap flips the active piece 180° to its back print.
- **Take a closer look** opens the studio inspect: the active piece glides to the centre and lifts (1.08) while its neighbours slide off the rail, and the caption becomes a size picker with Add to bag, Full details and ← Back to rack (Escape works too).
- Desktop: hover + drag to scroll. Mobile: native swipe, the active hanger stays centred, tap to open, tap again to flip.
- Keyboard: every hanger is a tab stop, Enter/Space opens then flips. `prefers-reduced-motion` drops the springs and sway.
- Slot sizes live in the `.rack` CSS variables (`app/globals.css`) so the server render is already the right size on every breakpoint — keep them in step with `DESKTOP` / `LAPTOP` / `TABLET` / `MOBILE` in the component. `LAPTOP` (≥1024px wide, ≤900px tall) keeps the name and shop button above the fold.
- Under the rail, a three-part sheet: name and price (left), segmented bars + Front | Back + actions (centre), the swing-tag (right, desktop). The pale disc comes up behind the active hanger.

## The hero

`components/HeroWordmark.tsx` — the name, very large, with two of the crowd standing in front of it (one on phones and tablets, with the name above). A three-line tagline top left, **Shop now** and **Explore new in** bottom left, the live drop bottom right — nothing else. Server-rendered, no client script. The figures are background-removed photos (`hero-him`, `hero-her` in `content/photos.ts`); swap them for your own shoot.

Under it: `CategoryBand` (Men / Women / Custom on one dark band), four "Best of" cards, a "For her" split, the rack, and `TrustStrip` (four promises with line icons). Buttons are square-cornered site-wide; a slim announcement bar sits above the header.

## Motion

One engine: Framer Motion (lazy-loaded) for the rack and showcase, CSS for everything else. All of it collapses under `prefers-reduced-motion`.

- `<Reveal>` fades blocks up as they scroll in; `<Reveal variant="mask">` slides display headings up from behind their own bottom edge (power4.out, 0.9s). Titles already on screen at load use `.mask-line > .mask-up`, which is CSS only.
- The product viewer turns between views like the garment on its hanger: to 90°, swap, back to 0°, with a 1.03 lift.
- The manifesto band's noise drifts against the scroll (`<Parallax>`).

**The renders** are `components/GarmentRender.tsx`: procedural studio garments (tee, hoodie, crop hood, crew, trucker, bomber, dress) with fabric grain, fold shading, rib trims and seam stitching, drawing each piece's real print placements. Use `<GarmentCutout garment={…} />` in pages — it shows cutout photography when a garment has `frontImage` / `backImage` / `sidePreview`, and the render otherwise. The rack masks those same photos into the hanger silhouette, so adding a shoot to the catalogue updates the hero too.

`npm run lint` and `npm run build` must pass before merging.
