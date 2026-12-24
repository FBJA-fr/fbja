"use client";

import { useRef, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import MembersDirectory from "@/components/MembersDirectory";
import { ArrowRightIcon } from "@/components/icons";

/** Committee page opening: title (held back until portraits arriving from the homepage have passed it), then everyone in rank order, in one edge-to-edge row to drag, swipe or step with the arrows. */
export default function TeamRow() {
  const t = useTranslations("home");
  const ta = useTranslations("about");
  const track = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ x: number; speed: number; moved: boolean } | null>(null);
  const glide = useRef(0);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    cancelAnimationFrame(glide.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: reduced ? "auto" : "smooth" });
  };

  // Touch already scrolls natively, so only the mouse needs drag handling.
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    // The biography popup also lives in here: dragging inside it must not move the row.
    if (!(e.target as Element).closest("ul")) return;
    cancelAnimationFrame(glide.current);
    drag.current = { x: e.clientX, speed: 0, moved: false };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (disc.current && e.pointerType === "mouse") {
      const box = el.getBoundingClientRect();
      disc.current.style.translate = `${e.clientX - box.left}px ${e.clientY - box.top}px`;
    }
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) {
      d.moved = true;
      // From here the click belongs to the row, so letting go does not open a member.
      el.setPointerCapture(e.pointerId);
    }
    el.scrollLeft -= dx;
    d.speed = d.speed * 0.6 + dx * 0.4;
    d.x = e.clientX;
  };

  const onEnd = () => {
    const el = track.current;
    let speed = drag.current?.moved ? drag.current.speed : 0;
    drag.current = null;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = () => {
      if (Math.abs(speed) < 0.5) return;
      el.scrollLeft -= speed;
      speed *= 0.94;
      glide.current = requestAnimationFrame(run);
    };
    run();
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded border border-navy/30 text-navy transition-colors hover:bg-navy hover:text-white";

  return (
    <section className="pale-top">
      <div className="mx-auto flex max-w-308 flex-wrap items-end justify-between gap-x-10 gap-y-5 px-4 pb-7 pt-8 sm:pt-10 lg:pb-6 lg:pt-26">
        <div className="max-w-3xl">
          <h1 className="rise [animation-delay:0.4s]! flex items-center gap-4 text-4xl font-bold leading-tight tracking-[-0.025em] text-navy sm:gap-5 sm:text-5xl">
          <span aria-hidden="true" className="flex shrink-0 -skew-x-[20deg] gap-1.5">
            <span className="h-9 w-2 bg-red sm:h-11" />
            <span className="h-9 w-2 bg-navy sm:h-11" />
          </span>
            {ta("teamTitle")}
          </h1>
          <p className="rise [animation-delay:0.5s]! mt-3 max-w-2xl text-lg leading-relaxed text-ink/85">{ta("intro")}</p>
        </div>
        <div className="rise [animation-delay:0.6s]! flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label={t("teamPrevious")} className={arrow}>
            <ArrowRightIcon className="h-5 w-5 rotate-180" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={t("teamNext")} className={arrow}>
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="team-row relative overflow-hidden">
        <div
          ref={track}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onEnd}
          onPointerCancel={onEnd}
          onPointerLeave={() => !drag.current?.moved && onEnd()}
          onDragStart={(e) => e.preventDefault()}
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <MembersDirectory />
        </div>
        <span ref={disc} aria-hidden="true" className="team-disc">
          <span>{t("teamDrag")}</span>
        </span>
      </div>
    </section>
  );
}
