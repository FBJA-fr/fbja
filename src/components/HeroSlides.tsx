"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

/** Hero photos behind the text; with several, a slideshow with a line per photo and a pause button. */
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
      <div className="hero-drift absolute inset-0 overflow-hidden">
        {/* On phones the title takes more of the height: the photos start above the window, so faces stay clear of it. */}
        <div className="absolute inset-0 max-md:-top-[16%]">
          {(others ? slides : slides.slice(0, 1)).map((src, i) => (
            // The previous photo stays opaque underneath, so the background never shows through.
            <Image
              key={src}
              src={src}
              alt=""
              fill
              loading="eager"
              fetchPriority={i === 0 ? "high" : "low"}
              // An upright phone shows a slice of a wide photo, scaled to the height: by its width alone it would load too small a file.
              sizes="max(100vw, 70svh)"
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
        </div>
        <div
          aria-hidden="true"
          className="photo-shade absolute inset-0 z-3"
        />
      </div>

      <div hidden={slides.length < 2} className="relative z-4 mx-auto w-full max-w-308 px-4 pb-6 md:absolute md:inset-x-0 md:bottom-10 md:pb-0">
        <div className="flex items-center gap-1 md:justify-end">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => show(i)}
              aria-label={t("slidesShow", { n: i + 1 })}
              aria-current={i === current ? "true" : undefined}
              className="group flex h-11 w-11 cursor-pointer items-center focus-visible:outline-white!"
            >
              <span className={`h-1 w-full transition-colors ${i === current ? "bg-white" : "bg-white/40 group-hover:bg-white/75"}`} />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? t("slidesPlay") : t("slidesPause")}
            className="flex h-11 w-11 shrink-0 items-center cursor-pointer justify-center text-white focus-visible:outline-white! motion-reduce:hidden"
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
