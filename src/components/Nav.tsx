"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { currentHref, navGroups, navLinks, photoPages } from "@/lib/nav";
import LocaleSwitcher from "@/components/LocaleSwitcher";

function Chevron({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

/** Top-level item: a red line along the bottom of the bar marks the open menu and the current section. */
const topItem = (on: boolean) =>
  `relative flex h-full items-center gap-1.5 whitespace-nowrap px-3 text-base md:max-xl:gap-1 md:max-xl:px-1.5 md:max-xl:text-[0.9rem] lg:max-xl:px-2 lg:max-xl:text-[0.95rem] font-semibold text-navy transition-colors in-data-clear:text-white focus-visible:-outline-offset-4! in-data-clear:outline-white! after:absolute after:inset-x-3 md:max-xl:after:inset-x-1.5 lg:max-xl:after:inset-x-2 after:bottom-0 after:h-1 after:origin-left after:bg-red in-data-clear:after:bg-white after:transition-transform after:duration-300 motion-reduce:after:transition-none ${
    on ? "" : "after:scale-x-0 hover:after:scale-x-100"
  }`;

export default function Nav() {
  const t = useTranslations("nav");
  const th = useTranslations("home");
  const tOrg = useTranslations("org");
  const tf = useTranslations("footer");
  const pathname = usePathname();
  const current = currentHref(pathname);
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

  // Slimmer, and with a shadow, once the page has scrolled.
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

  /** On pages that open with a photo the bar lies clear over the photo until the page scrolls or a menu opens. */
  const onPhoto = photoPages.includes(pathname);
  const clear = onPhoto && !scrolled && !panel && !open;

  return (
    // `contents` lets the bar stick to the page instead of to this header.
    <header className="contents">
      <div ref={pageTop} aria-hidden="true" className="absolute top-0 h-6 w-px" />

      {/* Its height stays the same, so nothing jumps when the bar inside becomes slimmer. On those pages the photo starts underneath.
          The row is 1.25rem wider than the page column on each side and padded by as much, to line up with the page. */}
      <div
        style={{ viewTransitionName: "site-nav" }}
        className={`pointer-events-none sticky top-0 z-50 h-18 lg:h-24 ${onPhoto ? "-mb-18 lg:-mb-24" : ""}`}
      >
        <div
          data-clear={clear ? "" : undefined}
          className={`pointer-events-auto transition-[height,box-shadow,background-color] duration-300 motion-reduce:transition-none ${scrolled ? "h-16" : "h-full"} ${
            clear ? "" : scrolled ? "bg-paper shadow-[0_10px_24px_-10px_rgb(0_21_64/0.35)]" : "bg-paper shadow-[0_1px_0_rgb(0_32_96/0.12)]"
          }`}
          onPointerLeave={(e) => e.pointerType === "mouse" && panel && showSoon(null)}
          onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && show(null)}
        >
          <div className="relative mx-auto h-full max-w-310">
            <div className="flex h-full items-center gap-3 lg:max-xl:gap-2 px-4 xl:px-5">
              <Link
                href="/"
                onClick={() => show(null)}
                className="shrink-0 rounded max-md:mr-auto in-data-clear:outline-white!"
                aria-label={tOrg("nameFull")}
              >
                <Image
                  src="/images/fbja-logo.png"
                  alt=""
                  width={280}
                  height={101}
                  className={`w-auto transition-[height] duration-300 motion-reduce:transition-none ${scrolled ? "h-12" : "h-14 xl:h-18"}`}
                  loading="eager"
                />
              </Link>

              <nav aria-label={th("navMenu")} className="mx-auto hidden self-stretch md:block">
                <ul className="flex h-full gap-0.5">
                  {navGroups.map((g) => {
                    const expanded = panel === g.key;
                    return (
                      <li key={g.key} className="relative">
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
                          className="drop absolute left-0 top-full w-84 bg-paper py-2 shadow-[0_24px_40px_-16px_rgb(0_21_64/0.5)]"
                        >
                          <ul>
                            {g.links.map((l) => (
                              <li key={l.key}>
                                <Link
                                  href={l.href}
                                  onClick={() => show(null)}
                                  aria-current={l.href === current ? "page" : undefined}
                                  className="block px-3 lg:max-xl:px-2 md:max-lg:px-1.5 py-3 transition-colors hover:bg-mist/60 focus-visible:-outline-offset-4!"
                                >
                                  <span className={`block text-lg font-bold leading-snug ${l.href === current ? "text-red" : "text-navy"}`}>
                                    {t(l.key)}
                                  </span>
                                  <span className="block text-base leading-snug text-ink/75">{t(`desc.${l.key}`)}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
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
              {/* The slant of the logo's blocks. */}
              <Link
                href="/membership"
                onClick={() => show(null)}
                className="relative isolate ml-2 mr-2 hidden h-12 items-center whitespace-nowrap px-6 font-bold text-white transition-colors before:absolute before:inset-0 before:-z-10 before:-skew-x-[20deg] before:bg-red before:transition-colors hover:before:bg-navy in-data-clear:outline-white! lg:inline-flex lg:max-xl:px-4 lg:max-xl:text-[0.95rem]"
              >
                {th("cta")}
              </Link>
              <button
                type="button"
                className="-mr-3 flex min-h-11 min-w-11 items-center justify-center gap-2 px-3 font-semibold text-navy in-data-clear:text-white in-data-clear:outline-white! lg:hidden"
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
                className="drop absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] border-t border-navy/15 overflow-y-auto overscroll-contain bg-paper px-4 pb-5 pt-2 shadow-[0_24px_40px_-16px_rgb(0_21_64/0.5)] md:left-auto md:w-88 lg:hidden"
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
                  className="mt-6 flex min-h-13 items-center justify-center rounded bg-red text-lg font-bold text-white md:mt-3"
                >
                  {th("cta")}
                </Link>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 text-navy">
                  <a href={`mailto:${tf("email")}`} className="flex min-h-11 items-center font-semibold underline">
                    {tf("email")}
                  </a>
                  <LocaleSwitcher />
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
          className={`fixed inset-0 z-40 ${open ? "fade bg-navy-dark/50" : ""}`}
        />
      )}
    </header>
  );
}
