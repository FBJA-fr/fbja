"use client";

import { useState, ViewTransition, type FocusEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { committee, initials, roleKeys } from "@/lib/committee";
import MemberModal from "@/components/MemberModal";

/**
 * Committee members in rank order as tall panels with cut-out portraits; a click opens the biography.
 * `preview` is the homepage version: a row that moves sideways while the page scrolls (.sideways in globals.css), swiped on small screens.
 * Otherwise one long row that TeamRow makes draggable.
 * Going from one to the other, each portrait travels to its new place (see .member in globals.css).
 * Names get a strip of fixed height and the cut-outs share one head size and height, so all heads line up.
 * Widths also follow the window height, so a whole portrait fits on short screens.
 */
export default function MembersDirectory({ preview = false }: { preview?: boolean }) {
  const t = useTranslations("home");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
  const members = committee;

  // The homepage row is moved by scrolling the page, so a member reached with the keyboard needs the matching scroll position.
  const bringIntoView = (e: FocusEvent<HTMLButtonElement>, i: number) => {
    const section = e.currentTarget.closest<HTMLElement>(".sideways");
    const row = e.currentTarget.closest("ul");
    if (!section || !row || !e.currentTarget.matches(":focus-visible") || !getComputedStyle(row).animationName.startsWith("sideways")) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const length = section.offsetHeight - 2 * window.innerHeight; // the last screen is the next section sliding over
    window.scrollTo({ top: top + (length * i) / (members.length - 1), behavior: "instant" });
  };

  return (
    <>
      <ul
        className={
          preview
            ? "stagger flex snap-x scroll-px-[max(1rem,calc(50vw-37.5rem))] gap-3 overflow-x-auto px-[max(1rem,calc(50vw-37.5rem))] [scrollbar-width:thin]"
            : "nudge flex w-max cursor-grab select-none gap-3 px-[max(1rem,calc(50vw-37.5rem))] active:cursor-grabbing"
        }
      >
        {members.map((m, i) => (
          <li key={m.slug} className={`w-[min(64vw,18.5rem,max(12rem,(100svh-13rem)*0.8))] shrink-0 ${preview ? "snap-start" : "lg:w-[clamp(12rem,(100svh-26rem)*0.8,max(18.5rem,21vw))]"}`}>
            <ViewTransition name={`member-${m.slug}`} share="member" default="none">
              <button
                type="button"
                onFocus={(e) => bringIntoView(e, i)}
                onClick={(e) => {
                  setOriginRect(e.currentTarget.getBoundingClientRect());
                  setOpenIndex(i);
                }}
                className={`team-panel relative block w-full @container overflow-hidden pt-28 text-center focus-visible:-outline-offset-4! ${
                  preview ? "bg-white" : "bg-mist/40 cursor-[inherit]"
                }`}
              >
                <span className="team-name absolute inset-x-0 top-0 z-1 block px-2 pt-4">
                  <span className="block text-xs leading-snug text-ink/80 @min-[14rem]:text-sm">
                    {roleKeys[m.role] ? t(`roles.${roleKeys[m.role]}`) : m.role}
                  </span>
                  <span className="mt-1.5 block font-heading text-base font-bold leading-tight @min-[12rem]:text-lg @min-[14rem]:text-xl text-navy">
                    {m.name}
                  </span>
                </span>
                <span className="relative block aspect-4/5">
                  {m.photo ? (
                    <Image
                      src={`/images/portraits/${m.slug}.webp`}
                      alt=""
                      fill
                      draggable={false}
                      sizes="(min-width: 1410px) 21vw, (min-width: 480px) 296px, 64vw"
                      className="object-cover object-bottom"
                    />
                  ) : (
                    <span aria-hidden="true" className="flex h-full items-center justify-center font-heading text-7xl font-bold text-navy/25 sm:text-8xl">
                      {initials(m.name)}
                    </span>
                  )}
                </span>
              </button>
            </ViewTransition>
          </li>
        ))}
      </ul>

      <MemberModal members={members} openIndex={openIndex} setOpenIndex={setOpenIndex} originRect={originRect} />
    </>
  );
}
