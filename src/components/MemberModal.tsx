"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import type { CommitteeMember, CommitteeBio } from "@/lib/committee";
import type { Locale } from "@/lib/sampleData";
import { FacebookIcon, LinkedinIcon, XIcon } from "@/components/icons";

function initials(name: string) {
  return name
    .replace("MD:", "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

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

  if (renderIndex === null) return null;
  const member = members[renderIndex];
  const bioText = bioFor(member.bio, locale);

  function close() {
    setOpenIndex(null);
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/70 p-4 transition-opacity duration-200 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
      onClick={close}
    >
      <div
        ref={panelRef}
        className="laminate laminate-hero relative grid w-full max-w-4xl gap-8 bg-paper p-6 sm:grid-cols-[220px_1fr] sm:p-10 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-md bg-navy text-2xl text-white transition-colors hover:bg-red"
        >
          ×
        </button>

        <div className="id-frame mx-auto h-fit w-40 sm:mx-0 sm:w-full">
          {member.photo ? (
            <div className="relative aspect-3/4 w-full overflow-hidden bg-navy">
              <Image src={member.photo} alt={member.name} fill sizes="(min-width: 640px) 220px, 160px" className="object-cover object-top" />
            </div>
          ) : (
            <span className="flex aspect-3/4 w-full items-center justify-center bg-navy font-heading text-4xl font-bold text-white">
              {initials(member.name)}
            </span>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-red">{member.role}</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy leading-tight">
            {member.name}
          </h2>
          {member.outlet && <p className="mt-4 text-ink/85 leading-relaxed">{member.outlet}</p>}
          {member.extra?.map((e) => (
            <p key={e} className="mt-2 text-sm text-ink/75 leading-relaxed">
              {e}
            </p>
          ))}

          {bioText && (
            <div className="mt-5 space-y-4 border-t border-navy/15 pt-5">
              {bioText.split("\n\n").map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-ink/85">
                  {p}
                </p>
              ))}
            </div>
          )}

          {(() => {
            const socialItems = [
              { key: "facebook", href: member.socials?.facebook, Icon: FacebookIcon, label: "Facebook" },
              { key: "linkedin", href: member.socials?.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
              { key: "x", href: member.socials?.x, Icon: XIcon, label: "X" },
            ];
            return (
              <div className="mt-5 flex gap-2">
                {socialItems.map(({ key, href, Icon, label }) =>
                  href ? (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-md bg-navy/10 text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      <Icon />
                    </a>
                  ) : (
                    <span
                      key={key}
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-md bg-navy/5 text-navy/35"
                    >
                      <Icon />
                    </span>
                  )
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
