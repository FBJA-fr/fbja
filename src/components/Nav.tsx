"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { currentHref, navGroups, navLinks } from "@/lib/nav";
import LocaleSwitcher from "@/components/LocaleSwitcher";

function Chevron({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

/** Top-level item on the dark pill: the open panel or the current section is a white pill. */
const topItem = (on: boolean) =>
  `nav-item flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-base md:max-xl:gap-1 md:max-xl:px-1.5 md:max-xl:text-[0.9rem] lg:max-xl:px-2 lg:max-xl:text-[0.95rem] font-semibold transition-colors focus-visible:outline-white! ${
    on ? "bg-white text-navy" : "text-white hover:bg-white/15"
  }`;

export default function Nav() {
  const t = useTranslations("nav");
  const th = useTranslations("home");
  const tOrg = useTranslations("org");
  const tf = useTranslations("footer");
  const current = currentHref(usePathname());
  const [panel, setPanel] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pageTop = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = (key: string | null) => {
    clearTimeout(timer.current);
    setPanel(key);
    if (key) setOpen(false);
  };
  // Short delay, so crossing another item on the way to the panel does not switch it.
  const showSoon = (key: string | null) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => show(key), 150);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // A full-width strip until it reaches the top of the window, then a floating pill.
  useEffect(() => {
    if (!pageTop.current) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(pageTop.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open && !panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, panel]);

  return (
    // `contents` lets the bar stick to the page instead of to this header.
    <header className="contents">
      <div ref={pageTop} aria-hidden="true" className="absolute top-0 h-6 w-px md:h-30" />

      {/* Masthead for wide screens. Its logo is the one in the bar below, drawn large here until the page scrolls. */}
      <div className="hidden h-30 bg-paper px-4 md:block">
        <div className="mx-auto flex h-full max-w-300 items-center justify-between pl-62 lg:pl-66 text-navy">
          <p className="leading-snug lg:text-lg text-navy/75">
            {tOrg("taglineLine1")}
            <span className="block">{tOrg("taglineLine2")}</span>
          </p>
          <a href={`mailto:${tf("email")}`} className="hidden min-h-11 items-center font-semibold hover:underline lg:flex">
            {tf("email")}
          </a>
        </div>
      </div>

      {/* From lg the page starts underneath the bar; below that the bar keeps its own navy row, so no photo is covered.
          The row inside is 1.25rem wider than the page column on each side and padded by as much, so the logo and the
          button line up with the page in both states. */}
      <div
        style={{ viewTransitionName: "site-nav" }}
        className={`pointer-events-none sticky top-0 z-50 h-20 md:max-lg:h-16 transition-[padding,background-color] duration-300 motion-reduce:transition-none lg:-mb-20 ${
          scrolled ? "px-3 pt-3" : "max-lg:bg-navy max-md:pt-2"
        }`}
      >
        <div
          data-top={scrolled ? undefined : ""}
          className={`nav-bar pointer-events-auto mx-auto transition-[max-width,border-radius,background-color,box-shadow] duration-300 motion-reduce:transition-none ${
            scrolled
              ? "max-w-310 rounded-[2rem] bg-navy-dark shadow-[0_12px_28px_-10px_rgb(0_21_64/0.6)]"
              : "max-w-[100vw] rounded-none bg-navy"
          }`}
          onPointerLeave={(e) => e.pointerType === "mouse" && panel && showSoon(null)}
          onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && show(null)}
        >
          <div className="relative mx-auto max-w-310">
            <div className="flex h-16 items-center gap-3 px-4 xl:px-5">
              <Link
                href="/"
                onClick={() => show(null)}
                className="nav-logo shrink-0 rounded focus-visible:outline-white! max-md:mr-auto md:focus-visible:outline-green!"
                aria-label={tOrg("nameFull")}
              >
                <Image
                  src="/images/fbja-logo.png"
                  alt=""
                  width={280}
                  height={101}
                  className="h-10 w-auto sm:h-11"
                  loading="eager"
                />
              </Link>

              <nav aria-label={th("navMenu")} className="mr-auto ml-4 hidden md:max-xl:ml-2 md:block">
                <ul className="flex gap-0.5">
                  {navGroups.map((g) => {
                    const expanded = panel === g.key;
                    return (
                      <li key={g.key}>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={`panel-${g.key}`}
                          onPointerEnter={(e) => e.pointerType === "mouse" && showSoon(g.key)}
                          // Hover has already opened it for a mouse, so only touch and keyboard toggle.
                          onClick={(e) =>
                            show(expanded && (e.nativeEvent as PointerEvent).pointerType !== "mouse" ? null : g.key)
                          }
                          className={`${topItem(expanded || (!panel && g.links.some((l) => l.href === current)))} cursor-pointer`}
                        >
                          {t(g.key)}
                          <Chevron className={expanded ? "rotate-180" : ""} />
                        </button>

                        <div
                          id={`panel-${g.key}`}
                          hidden={!expanded}
                          onPointerEnter={() => clearTimeout(timer.current)}
                          className="drop absolute inset-x-0 top-full mt-2 rounded-3xl bg-paper shadow-[0_24px_40px_-16px_rgb(0_21_64/0.5)]"
                        >
                          <div className="grid grid-cols-[13rem_1fr] gap-6 p-6 lg:grid-cols-[20rem_1fr] lg:gap-10 lg:p-8">
                            <div className="relative aspect-video overflow-hidden rounded-xl bg-mist">
                              <Image src={g.image} alt="" fill sizes="320px" className="object-cover" />
                            </div>
                            <ul className="grid grid-cols-2 content-start gap-x-6 lg:gap-x-10">
                              {g.links.map((l) => (
                                <li key={l.key} className="border-t border-navy/20">
                                  <Link
                                    href={l.href}
                                    onClick={() => show(null)}
                                    aria-current={l.href === current ? "page" : undefined}
                                    className="group block h-full py-4"
                                  >
                                    <span
                                      className={`block text-xl font-bold group-hover:underline ${
                                        l.href === current ? "text-red" : "text-navy"
                                      }`}
                                    >
                                      {t(l.key)}
                                    </span>
                                    <span className="mt-0.5 block text-ink/75">{t(`desc.${l.key}`)}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                  {navLinks.map((l) => (
                    <li key={l.key}>
                      <Link
                        href={l.href}
                        onPointerEnter={(e) => e.pointerType === "mouse" && panel && showSoon(null)}
                        onClick={() => show(null)}
                        aria-current={l.href === current ? "page" : undefined}
                        className={topItem(!panel && l.href === current)}
                      >
                        {t(l.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="hidden lg:block">
                <LocaleSwitcher />
              </div>
              <Link
                href="/membership"
                onClick={() => show(null)}
                className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-red px-5 text-base font-bold text-white lg:max-xl:px-4 lg:max-xl:text-[0.95rem] transition-colors hover:bg-white hover:text-navy focus-visible:outline-white! lg:inline-flex"
              >
                {th("cta")}
              </Link>
              <button
                type="button"
                className="flex min-h-11 items-center gap-2 rounded-full bg-white px-4 font-semibold text-navy focus-visible:outline-white! md:px-3 lg:hidden"
                onClick={() => {
                  show(null);
                  setOpen((v) => !v);
                }}
                aria-expanded={open}
                aria-controls="mobile-nav"
              >
                <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                  <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
                </svg>
                {/* From md the links are in the bar, and there is only room for the icon. */}
                <span className="md:sr-only">{open ? th("navClose") : th("navMenu")}</span>
              </button>
            </div>

            {open && (
              <nav
                id="mobile-nav"
                aria-label={th("navMenu")}
                className="drop absolute inset-x-2 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl bg-paper px-5 pb-5 pt-2 shadow-[0_24px_40px_-16px_rgb(0_21_64/0.5)] md:left-auto md:w-88 lg:hidden"
              >
                <div className="md:hidden">
                  {navGroups.map((g) => (
                    <details
                      key={g.key}
                      name="mobile-nav"
                      open={g.links.some((l) => l.href === current)}
                      className="group border-b border-navy/20"
                    >
                      <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between text-xl font-bold text-navy [&::-webkit-details-marker]:hidden">
                        {t(g.key)}
                        <Chevron className="group-open:rotate-180" />
                      </summary>
                      <ul className="pb-3">
                        {g.links.map((l) => (
                          <li key={l.key}>
                            <Link
                              href={l.href}
                              onClick={() => setOpen(false)}
                              aria-current={l.href === current ? "page" : undefined}
                              className={`flex min-h-12 items-center text-lg ${l.href === current ? "font-bold text-red" : "text-ink"}`}
                            >
                              {t(l.key)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                  {navLinks.map((l) => (
                    <Link
                      key={l.key}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={l.href === current ? "page" : undefined}
                      className={`flex min-h-15 items-center border-b border-navy/20 text-xl font-bold ${
                        l.href === current ? "text-red" : "text-navy"
                      }`}
                    >
                      {t(l.key)}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/membership"
                  onClick={() => setOpen(false)}
                  className="mt-6 flex min-h-13 items-center justify-center rounded-full bg-red text-lg font-bold text-white md:mt-3"
                >
                  {th("cta")}
                </Link>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 text-navy">
                  <a href={`mailto:${tf("email")}`} className="flex min-h-11 items-center font-semibold underline">
                    {tf("email")}
                  </a>
                  {/* The switcher is translucent, so on this white card it needs navy behind it. */}
                  <div className="rounded-full bg-navy">
                    <LocaleSwitcher />
                  </div>
                </div>
              </nav>
            )}
          </div>
        </div>
      </div>

      {(panel || open) && (
        <div
          aria-hidden="true"
          onClick={() => {
            show(null);
            setOpen(false);
          }}
          className="fade fixed inset-0 z-40 bg-navy-dark/50"
        />
      )}
    </header>
  );
}
