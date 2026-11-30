"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { useDialog } from "@/lib/useDialog";
import { categories, categorySlug, formatINR, garments, liveGarments } from "@/content/garments";
import { nextDrop } from "@/content/drops";
import { nav, site } from "@/content/site";
import GarmentCutout from "./GarmentCutout";
import SearchOverlay from "./SearchOverlay";
import Wordmark from "./Wordmark";

const count = (gender: "men" | "women", category?: string) =>
  garments.filter((g) => (g.gender === gender || g.gender === "unisex") && g.status === "live" && (!category || g.category === category)).length;

const landsOn = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

/* ———————————————————— desktop: the Collections panel ———————————————————— */

function CollectionsPanel({ id, onNavigate }: { id: string; onNavigate: () => void }) {
  // a piece photographed from behind if there is one, else the newest cutout on the rail
  const cutouts = liveGarments().filter((g) => g.frontImage).sort((a, b) => b.order - a.order);
  const feature = cutouts.find((g) => g.backImage) ?? cutouts[0];
  const side = feature?.backImage ? "back" : "front";
  return (
    <div id={id} className="panel-down absolute inset-x-0 top-full hidden lg:block border-y hairline bg-alabaster shadow-[0_30px_60px_-40px_rgb(17_17_17/0.35)]">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_1fr_1fr_17rem] gap-10 px-6 py-10">
        <div>
          <p className="label text-steel-deep">The drops</p>
          <ul className="mt-4 space-y-3">
            {nav.collections.map((c) => (
              <li key={c.href}>
                <Link href={c.href} onClick={onNavigate} className="group/l block">
                  <span className="display text-lg transition-colors group-hover/l:text-terracotta">{c.label}</span>
                  <span className="block text-xs text-steel-deep">{c.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {(["men", "women"] as const).map((gender) => (
          <div key={gender}>
            <p className="label text-steel-deep">{gender === "men" ? "Men" : "Women"} — by piece</p>
            <ul className="mt-4 space-y-2.5">
              {categories
                .filter((c) => count(gender, c) > 0)
                .map((c) => (
                  <li key={c}>
                    <Link href={`/${gender}?category=${categorySlug(c)}`} onClick={onNavigate} className="flex items-baseline justify-between gap-4 text-sm hover:text-terracotta">
                      {c}
                      <span className="tabular text-xs text-steel-deep">{count(gender, c)}</span>
                    </Link>
                  </li>
                ))}
              <li className="pt-1">
                <Link href={`/${gender}`} onClick={onNavigate} className="label link-line">
                  All {gender === "men" ? "men's" : "women's"}
                </Link>
              </li>
            </ul>
            {gender === "women" && (
              <>
                <p className="label mt-8 text-steel-deep">The story</p>
                <ul className="mt-3 space-y-2.5">
                  {nav.story.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} onClick={onNavigate} className="text-sm hover:text-terracotta">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
        {feature && (
          <Link href={`/product/${feature.slug}`} onClick={onNavigate} className="group/f relative block overflow-hidden bg-alabaster-2 p-5">
            <div aria-hidden className="disc w-[68%] !top-[38%]" />
            <div className="relative mx-auto h-40 transition-transform duration-700 ease-[var(--ease-out)] group-hover/f:-translate-y-1">
              <GarmentCutout garment={feature} side={side} hanger={false} sizes="240px" alt="" className="mx-auto h-full w-auto" />
            </div>
            <p className="label relative mt-3 text-steel-deep">{side === "back" ? "Read it from behind" : "New on the rail"}</p>
            <p className="relative mt-1 text-sm font-semibold">
              {feature.name} <span className="tabular font-normal text-steel-deep">· {formatINR(feature.price)}</span>
            </p>
          </Link>
        )}
      </div>
    </div>
  );
}

/* ———————————————————— phones & tablets: the full-screen menu ———————————————————— */

function MobileMenu({ open, onClose, onSearch }: { open: boolean; onClose: () => void; onSearch: () => void }) {
  const panelRef = useDialog<HTMLDivElement>(open, onClose);
  const pathname = usePathname();
  const next = nextDrop();
  if (!open) return null;

  const big = [
    { href: "/men", label: "Men", meta: `${count("men")} pieces` },
    { href: "/women", label: "Women", meta: `${count("women")} pieces` },
    { href: "/new-arrivals", label: "New arrivals", meta: "Newest first" },
    { href: nav.drop.href, label: nav.drop.label, meta: next ? `Lands ${landsOn(next.date)}` : "" },
    { href: nav.custom.href, label: "Custom tees", meta: "Your art" },
  ];

  return (
    <div ref={panelRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1} className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-alabaster outline-none lg:hidden" style={{ animation: "fade-in 0.25s both" }}>
      <div className="flex h-16 shrink-0 items-center justify-between border-b hairline px-4 sm:px-6">
        <button type="button" onClick={onClose} className="label -ml-2 flex items-center gap-2 px-2 py-3">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
          Close
        </button>
        <Wordmark variant="text" size="sm" />
        <button
          type="button"
          onClick={() => {
            onClose();
            onSearch();
          }}
          className="label -mr-2 px-2 py-3"
        >
          Search
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 px-4 pb-10 pt-4 sm:px-6">
        <ul>
          {big.map((item, i) => (
            <li key={item.href} className="border-b hairline" style={{ animation: `copy-in 0.5s var(--ease-out) ${80 + i * 55}ms both` }}>
              <Link href={item.href} onClick={onClose} aria-current={pathname === item.href ? "page" : undefined} className="flex items-baseline justify-between gap-4 py-4 aria-[current=page]:text-terracotta">
                <span className="display text-[2.4rem] leading-none sm:text-5xl">{item.label}</span>
                <span className="label shrink-0 text-steel-deep">{item.meta}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8" style={{ animation: "copy-in 0.5s var(--ease-out) 320ms both" }}>
          {(["men", "women"] as const).map((gender) => (
            <div key={gender}>
              <p className="label text-steel-deep">{gender === "men" ? "Men" : "Women"} — by piece</p>
              <ul className="mt-2">
                {categories
                  .filter((c) => count(gender, c) > 0)
                  .map((c) => (
                    <li key={c}>
                      <Link href={`/${gender}?category=${categorySlug(c)}`} onClick={onClose} className="block py-2 text-[0.95rem]">
                        {c}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="label text-steel-deep">The story</p>
            <ul className="mt-2">
              {nav.story.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} onClick={onClose} className="block py-2 text-[0.95rem]">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-steel-deep">Help</p>
            <ul className="mt-2">
              {nav.help.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} onClick={onClose} className="block py-2 text-[0.95rem]">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t hairline pt-5 text-sm text-carbon-2" style={{ animation: "copy-in 0.5s var(--ease-out) 380ms both" }}>
          <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="link-line">
            WhatsApp {site.whatsapp.display}
          </a>
          <p className="serif-note mt-4 text-lg text-steel-deep">Noise you can wear.</p>
        </div>
      </nav>
    </div>
  );
}

/* ———————————————————— the header ———————————————————— */

export default function Header() {
  const pathname = usePathname();
  const { count: bagCount, subtotal, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelWrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close everything on navigation
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
    setPanelOpen(false);
  }, [pathname]);

  // the panel: Escape returns to its trigger; a click anywhere else closes it
  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanelOpen(false);
        trigger.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!panelWrap.current?.contains(e.target as Node)) setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [panelOpen]);

  // ⌘K / Ctrl+K opens search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  // hover intent on pointer devices: open on arrival, close after a beat so the cursor can travel
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setPanelOpen(true), 90);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setPanelOpen(false), 220);
  };

  const isOn = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkCls = (on: boolean) => `label relative py-2 transition-colors hover:text-terracotta ${on ? "text-terracotta" : "text-carbon"}`;

  return (
    <>
      {/* announcement bar: scrolls away, the header below stays */}
      <div className="bg-carbon text-alabaster">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-[0.65rem] font-semibold uppercase tracking-[0.16em] sm:px-6">
          <p className="truncate">Free shipping over {formatINR(site.freeShippingOver)} · UPI &amp; COD</p>
          <nav aria-label="Help" className="hidden items-center gap-5 text-alabaster/70 sm:flex">
            <Link href="/size-help" className="transition-colors hover:text-alabaster">
              Size help
            </Link>
            <span aria-hidden className="text-alabaster/25">|</span>
            <Link href="/faq" className="transition-colors hover:text-alabaster">
              Help
            </Link>
            <span aria-hidden className="text-alabaster/25">|</span>
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-alabaster">
              WhatsApp
            </a>
          </nav>
        </div>
      </div>
      <header className={`glass sticky top-0 z-40 transition-[box-shadow,border-color] duration-300 ${scrolled || panelOpen ? "border-b hairline" : "border-b border-transparent"}`}>
        <a href="#main" className="skip-link label">
          Skip to content
        </a>
        <div ref={panelWrap} onPointerLeave={hoverClose} onPointerEnter={() => clearTimeout(hoverTimer.current)}>
          <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6">
            {/* left: navigation */}
            <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-7">
              {nav.primary.map((item) => (
                <Link key={item.href} href={item.href} className={linkCls(isOn(item.href))} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              ))}
              <button
                ref={trigger}
                type="button"
                aria-expanded={panelOpen}
                aria-controls="collections-panel"
                onClick={() => setPanelOpen((v) => !v)}
                onPointerEnter={hoverOpen}
                className={`${linkCls(panelOpen || isOn("/new-arrivals") || isOn("/lookbook"))} flex items-center gap-1.5`}
              >
                Collections
                <svg viewBox="0 0 10 6" className={`h-1.5 w-2.5 transition-transform duration-300 ${panelOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M1 1l4 4 4-4" />
                </svg>
              </button>
              <Link href={nav.drop.href} className={`${linkCls(isOn(nav.drop.href))} flex items-center gap-2`}>
                <span aria-hidden className="relative flex size-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-cobalt opacity-60 motion-reduce:hidden" />
                  <span className="relative size-1.5 rounded-full bg-cobalt" />
                </span>
                {nav.drop.label}
              </Link>
              {/* also in the Collections panel; its own link once there is room */}
              <Link href={nav.custom.href} className={`${linkCls(isOn(nav.custom.href))} hidden xl:inline`} aria-current={pathname === nav.custom.href ? "page" : undefined}>
                {nav.custom.label}
              </Link>
            </nav>
            <button type="button" className="label -ml-2 flex items-center gap-2 justify-self-start px-2 py-3 lg:hidden" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}>
              <svg viewBox="0 0 18 10" className="h-2.5 w-[1.1rem]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M0 1h18M0 9h12" />
              </svg>
              Menu
            </button>

            {/* centre: the mark */}
            <Wordmark href="/" variant="horizontal" size="sm" />

            {/* right: search + bag */}
            <div className="flex items-center justify-end gap-1 sm:gap-3">
              <button type="button" onClick={() => setSearchOpen(true)} aria-keyshortcuts="Meta+K Control+K" className="label flex items-center gap-1.5 px-2 py-3 hover:text-terracotta">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <span className="sr-only md:not-sr-only">Search</span>
              </button>
              <button
                type="button"
                onClick={openDrawer}
                className="label flex h-9 items-center gap-2 rounded-full bg-carbon pl-3.5 pr-1.5 text-alabaster transition-colors hover:bg-terracotta"
              >
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M3 5.5h10l-.8 8.5H3.8L3 5.5zM5.8 5.5V4a2.2 2.2 0 0 1 4.4 0v1.5" strokeLinejoin="round" />
                </svg>
                <span className="hidden sm:inline">Bag</span>
                {bagCount > 0 && <span className="tabular hidden text-alabaster/70 md:inline">{formatINR(subtotal)}</span>}
                <span key={bagCount} aria-hidden className={`tabular inline-flex size-6 items-center justify-center rounded-full bg-alabaster text-[0.65rem] text-carbon ${bagCount ? "pop-in" : ""}`}>
                  {bagCount}
                </span>
                <span className="sr-only">
                  , {bagCount} {bagCount === 1 ? "item" : "items"}
                </span>
              </button>
            </div>
          </div>

          {panelOpen && <CollectionsPanel id="collections-panel" onNavigate={closePanel} />}
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} onSearch={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  );
}
