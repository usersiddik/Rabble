"use client";

import { useEffect, useRef } from "react";

const FOCUSABLE = "button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex='-1'])";

/**
 * Modal behaviour shared by every dialog (bag, size guide, quick view, mobile menu):
 * focus moves into the panel, Tab cycles inside it, Escape closes, the page stops
 * scrolling, and focus returns to whatever opened it.
 */
export function useDialog<T extends HTMLElement>(open: boolean, onClose: () => void, { initialFocus }: { initialFocus?: string } = {}) {
  const panelRef = useRef<T>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const returnFocus = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const first = initialFocus ? panel?.querySelector<HTMLElement>(initialFocus) : null;
    (first ?? panel)?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const focusables = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      const head = focusables[0];
      const tail = focusables[focusables.length - 1];
      if (!head || !tail) return;
      if (e.shiftKey && (document.activeElement === head || document.activeElement === panel)) {
        e.preventDefault();
        tail.focus();
      } else if (!e.shiftKey && document.activeElement === tail) {
        e.preventDefault();
        head.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      // only hand focus back if it is still inside the dialog (a link may have navigated away)
      if (!document.activeElement || document.activeElement === document.body || panel?.contains(document.activeElement)) {
        returnFocus?.focus?.({ preventScroll: true });
      }
    };
  }, [open, initialFocus]);

  return panelRef;
}
