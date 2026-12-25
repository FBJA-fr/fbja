"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { glideToTop } from "@/components/SmoothScroll";

/**
 * Back to the top: a slanted block like those of the logo, filling with red as the page is read (.to-top in globals.css).
 * On phones it would cover text, so there it only shows while scrolling back up and at the end of the page.
 */
export default function ScrollToTop() {
  const t = useTranslations("nav");
  const [state, setState] = useState<"hidden" | "wide" | "shown">("hidden");

  useEffect(() => {
    let last = window.scrollY;
    let up = false;
    const onScroll = () => {
      const y = window.scrollY;
      // A few pixels either way are a resting finger, not a direction.
      if (Math.abs(y - last) > 6) {
        up = y < last;
        last = y;
      }
      const atEnd = y + window.innerHeight > document.documentElement.scrollHeight - 80;
      setState(y < 600 ? "hidden" : up || atEnd ? "shown" : "wide");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t("toTop")}
      onClick={glideToTop}
      className={`to-top group fixed bottom-5 right-5 z-40 h-14 w-13 cursor-pointer text-white transition-[opacity,translate,visibility] duration-300 ease-out sm:bottom-7 sm:right-7 ${
        state === "shown" ? "" : `invisible translate-y-4 opacity-0 ${state === "wide" ? "md:visible md:translate-y-0 md:opacity-100" : ""}`
      }`}
    >
      <span className="absolute inset-0 -skew-x-[20deg] overflow-hidden bg-navy shadow-[0_10px_24px_-8px_rgb(0_21_64/0.6)] ring-1 ring-white/35">
        <span className="to-top-fill absolute inset-0 origin-bottom bg-red" />
      </span>
      <span className="absolute inset-0 overflow-hidden">
        {/* Two arrows: pointed at, one leaves through the top while the other follows from below. */}
        {["", "translate-y-full"].map((place) => (
          <span key={place} className={`absolute inset-0 grid place-items-center ${place}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:-translate-y-14" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M12 21V3.5M5 10.5l7-7 7 7" />
            </svg>
          </span>
        ))}
      </span>
    </button>
  );
}
