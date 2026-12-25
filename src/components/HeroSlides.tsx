"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

/** Hero photos with a thumbnail per photo and a pause button: above the text on small screens, behind it from lg. */
export default function HeroSlides({ slides }: { slides: string[] }) {
  const t = useTranslations("home");
  const [{ current, previous }, setSlide] = useState({ current: 0, previous: 0 });
  const [paused, setPaused] = useState(false);
  // The other photos wait until the page has loaded, so they never slow the first one down.
  const [others, setOthers] = useState(false);

  useEffect(() => {
    const start = () => setOthers(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(start);
      return () => clearTimeout(timer);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const show = (i: number) => setSlide((s) => (i === s.current ? s : { current: i, previous: s.current }));

  useEffect(() => {
    if (slides.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setSlide({ current: (current + 1) % slides.length, previous: current }), 6000);
    return () => clearTimeout(timer);
  }, [current, paused, slides.length]);

  return (
    <>
      <div className="relative order-first aspect-video overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
        {(others ? slides : slides.slice(0, 1)).map((src, i) => (
          // The previous photo stays opaque underneath, so the background never shows through.
          <Image
            key={src}
            src={src}
            alt=""
            fill
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
            sizes="100vw"
            style={paused ? { animationPlayState: "paused" } : undefined}
            // The zoom carries on while a photo fades out underneath the next one, so it never jumps.
            className={`object-cover ${i === current || i === previous ? "hero-zoom" : ""} ${
              i === current
                ? "z-2 opacity-100 transition-opacity duration-1000 motion-reduce:transition-none"
                : i === previous
                  ? "z-1 opacity-100"
                  : "opacity-0"
            }`}
          />
        ))}
        <div
          className="absolute inset-0 z-3 bg-linear-to-r from-navy-dark via-navy-dark/65 via-45% to-transparent to-80% max-lg:hidden"
          aria-hidden="true"
        />
      </div>

      <div hidden={slides.length < 2} className="order-first z-4 mx-auto flex w-full max-w-308 items-center px-4 pt-4 lg:absolute lg:inset-x-0 lg:bottom-16 lg:justify-end lg:pt-0">
        <div className="flex min-w-0 items-center gap-1.5 min-[360px]:gap-2.5">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => show(i)}
              aria-label={t("slidesShow", { n: i + 1 })}
              aria-current={i === current ? "true" : undefined}
              className={`relative h-11 w-14 overflow-hidden rounded border-2 transition-opacity focus-visible:outline-white! lg:h-14 lg:w-20 ${
                i === current ? "border-white" : "border-white/40 opacity-75 hover:opacity-100"
              }`}
            >
              {others && <Image src={src} alt="" fill sizes="80px" className="object-cover" />}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? t("slidesPlay") : t("slidesPause")}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-navy text-white transition-colors hover:bg-red focus-visible:outline-white! motion-reduce:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
              <path d={paused ? "M8 5v14l11-7z" : "M7 5h4v14H7zM13 5h4v14h-4z"} />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
