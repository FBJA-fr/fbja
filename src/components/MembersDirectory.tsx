"use client";

import { useState } from "react";
import Image from "next/image";
import { committee } from "@/lib/committee";
import { FacebookIcon, LinkedinIcon, XIcon } from "@/components/icons";
import MemberModal from "@/components/MemberModal";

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

export default function MembersDirectory() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {committee.map((m, i) => (
          <li key={m.slug} className="flex">
            <button
              type="button"
              onClick={(e) => {
                setOriginRect(e.currentTarget.getBoundingClientRect());
                setOpenIndex(i);
              }}
              className="laminate-flat group flex w-full flex-col p-4 text-left"
            >
              <span className="id-frame block">
                <span className="relative block aspect-3/4 w-full overflow-hidden bg-navy/10">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={m.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center font-heading text-5xl font-bold text-navy/70">
                      {initials(m.name)}
                    </span>
                  )}
                </span>
              </span>

              <span className="mt-4 flex flex-1 flex-col">
                <span className="font-heading text-xl font-extrabold leading-tight text-navy group-hover:underline">
                  {m.name}
                </span>
                <span className="mt-1.5 text-sm font-semibold text-red">{m.role}</span>
                {m.outlet && <span className="mt-1 text-sm text-ink/80">{m.outlet}</span>}
                <span className="mt-auto flex items-center gap-4 pt-4 text-navy/60" aria-hidden="true">
                  <FacebookIcon className="h-4 w-4" />
                  <XIcon className="h-4 w-4" />
                  <LinkedinIcon className="h-4 w-4" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <MemberModal
        members={committee}
        openIndex={openIndex}
        setOpenIndex={setOpenIndex}
        originRect={originRect}
      />
    </>
  );
}
