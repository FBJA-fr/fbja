"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { initials, roleKeys, type CommitteeMember, type CommitteeBio } from "@/lib/committee";
import type { Locale } from "@/lib/sampleData";
import { FacebookIcon, LinkedinIcon, XIcon } from "@/components/icons";

function bioFor(bio: CommitteeBio | undefined, locale: Locale) {
  if (!bio) return undefined;
  return bio[locale] ?? bio.en ?? bio.fr ?? bio.bn;
}

export default function MemberModal({
  members,
  openIndex,
  setOpenIndex,
  originRect,
}: {
  members: CommitteeMember[];
  openIndex: number | null;
  setOpenIndex: (i: number | null) => void;
  originRect?: DOMRect | null;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const [renderIndex, setRenderIndex] = useState(openIndex);
  const [closing, setClosing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const prevOpenIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (openIndex !== null) {
      setRenderIndex(openIndex);
      setClosing(false);
    } else if (renderIndex !== null) {
      setClosing(true);
      const id = setTimeout(() => setRenderIndex(null), 260);
      return () => clearTimeout(id);
    }
  }, [openIndex, renderIndex]);

  // FLIP — grow the panel from the clicked card's on-screen rect, and shrink back into it on close.
  useLayoutEffect(() => {
    const prevOpen = prevOpenIndexRef.current;
    prevOpenIndexRef.current = openIndex;

    const panel = panelRef.current;
    if (!panel || !originRect) return;

    const originCenterX = originRect.left + originRect.width / 2;
    const originCenterY = originRect.top + originRect.height / 2;

    // Opening — panel just mounted at its natural (final) position/size.
    if (prevOpen === null && openIndex !== null) {
      const finalRect = panel.getBoundingClientRect();
      const scaleX = originRect.width / finalRect.width;
      const scaleY = originRect.height / finalRect.height;
      const dx = originCenterX - (finalRect.left + finalRect.width / 2);
      const dy = originCenterY - (finalRect.top + finalRect.height / 2);

      panel.style.transition = "none";
      panel.style.transformOrigin = "center center";
      panel.style.transform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
      panel.style.opacity = "0.5";
      // Force reflow so the transition below actually animates from this state.
      void panel.getBoundingClientRect();

      requestAnimationFrame(() => {
        panel.style.transition = "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease";
        panel.style.transform = "none";
        panel.style.opacity = "1";
      });
    }

    // Closing — shrink from wherever the panel currently is back to the origin card.
    if (prevOpen !== null && openIndex === null) {
      const currentRect = panel.getBoundingClientRect();
      const scaleX = originRect.width / currentRect.width;
      const scaleY = originRect.height / currentRect.height;
      const dx = originCenterX - (currentRect.left + currentRect.width / 2);
      const dy = originCenterY - (currentRect.top + currentRect.height / 2);

      panel.style.transformOrigin = "center center";
      panel.style.transition = "transform 0.26s cubic-bezier(0.4, 0, 1, 1), opacity 0.22s ease";
      panel.style.transform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
      panel.style.opacity = "0";
    }
  }, [openIndex, originRect]);

  // Keyboard: focus moves into the popup, Escape closes it, and focus goes back to the member afterwards.
  const isOpen = openIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenIndex(null);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen, setOpenIndex]);

  if (renderIndex === null) return null;
  const member = members[renderIndex];
  const bioText = bioFor(member.bio, locale);

  function close() {
    setOpenIndex(null);
  }

  const socials = [
    { href: member.socials?.facebook, Icon: FacebookIcon, label: "Facebook" },
    { href: member.socials?.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
    { href: member.socials?.x, Icon: XIcon, label: "X" },
  ].filter((item) => item.href);

  return (
    <div
      className={`fixed inset-0 z-50 flex cursor-auto items-center justify-center bg-navy-dark/75 p-4 transition-opacity duration-200 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
      onClick={close}
    >
      {/* The member's panel itself, grown larger, with the biography beside it (below it on phones). */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={member.name}
        className="relative grid max-h-[88vh] w-full max-w-5xl overflow-y-auto overscroll-contain bg-white shadow-2xl sm:min-h-[min(88vh,36rem)] sm:grid-cols-[minmax(15rem,22rem)_1fr] sm:grid-rows-[minmax(0,1fr)] sm:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex flex-col overflow-hidden bg-linear-to-b from-[#b9cdf0] to-mist text-center">
          <div className="px-14 pt-8 sm:px-6">
            <p className="text-sm leading-snug text-ink/85">
              {roleKeys[member.role] ? t(`roles.${roleKeys[member.role]}`) : member.role}
            </p>
            <h2 className="mt-1.5 text-2xl font-bold leading-tight tracking-[-0.02em] text-navy sm:text-3xl">{member.name}</h2>
          </div>
          <div className="relative mt-4 aspect-square w-full overflow-hidden sm:mt-auto sm:aspect-4/5">
            {member.photo ? (
              <Image
                src={`/images/portraits/${member.slug}.webp`}
                alt=""
                fill
                sizes="(min-width: 640px) 352px, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <span aria-hidden="true" className="flex h-full items-center justify-center font-heading text-8xl font-bold text-navy/30">
                {initials(member.name)}
              </span>
            )}
          </div>
        </div>

        <div className={`p-6 sm:overflow-y-auto sm:overscroll-contain sm:px-10 sm:py-9 ${bioText ? "" : "sm:self-center"}`}>
          {member.outlet && (
            <p className="font-heading text-xl font-bold leading-snug text-navy sm:pr-12 sm:text-2xl">{member.outlet}</p>
          )}
          {member.extra && <p className="mt-2 leading-relaxed text-ink/80 sm:pr-12">{member.extra.join(" · ")}</p>}

          {bioText && (
            <div className="mt-5 max-w-prose space-y-4 border-t border-navy/20 pt-5">
              {bioText.split("\n\n").map((p, i) => (
                <p key={i} className="leading-relaxed text-ink/90">
                  {p}
                </p>
              ))}
            </div>
          )}

          {socials.length > 0 && (
            <div className="mt-6 flex gap-2">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded bg-navy text-white transition-colors hover:bg-red"
                >
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          autoFocus
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded bg-navy text-white transition-colors hover:bg-red"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
