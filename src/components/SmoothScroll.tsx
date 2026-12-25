"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenis: Lenis | undefined;

/** Instantly with reduced motion. */
export function glideToTop() {
  if (!lenis) return window.scrollTo(0, 0);
  lenis.scrollTo(0, { duration: 1.6, easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2) });
}

/**
 * Turns the steps of a mouse wheel into one gliding movement, so everything tied to scrolling glides too.
 * Touch screens keep their own scrolling; with reduced motion nothing is smoothed.
 */
export default function SmoothScroll() {
  useEffect(() => {
    lenis = new Lenis({ autoRaf: true, autoToggle: true, allowNestedScroll: true, stopInertiaOnNavigate: true, lerp: 0.085 });

    // On the homepage a held section can lie under the next one, where the browser counts its links as visible.
    const uncover = ({ target }: FocusEvent) => {
      if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
      const section = target.closest<HTMLElement>(".swap, .unfold, .sideways, .wall");
      if (!section || target.closest(".sideways ul")) return; // MembersDirectory brings its own cards into view
      const box = target.getBoundingClientRect();
      const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      // Nothing found means outside the window, not covered; outside <main> is the menu or the button to the top.
      if (top?.closest("main") && !section.contains(top)) window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
      // A column of organisations becomes a scrolling one only once it has focus.
      requestAnimationFrame(() => target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" }));
    };
    document.addEventListener("focusin", uncover);
    return () => {
      document.removeEventListener("focusin", uncover);
      lenis?.destroy();
      lenis = undefined;
    };
  }, []);

  return null;
}
