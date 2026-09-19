"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { mainNavItems } from "@/lib/nav";
import LocaleSwitcher from "@/components/LocaleSwitcher";

const dropdowns: Record<string, { href: string; labelKey: string }[]> = {
  about: [
    { href: "/about", labelKey: "whatWeDo" },
    { href: "/about/committee", labelKey: "committee" },
  ],
  members: [
    { href: "/members", labelKey: "members" },
    { href: "/about/committee", labelKey: "committee" },
  ],
  news: [
    { href: "/news", labelKey: "news" },
    { href: "/news/statements", labelKey: "statements" },
  ],
  press: [
    { href: "/press", labelKey: "press" },
    { href: "/gallery", labelKey: "gallery" },
    { href: "/resources", labelKey: "resources" },
  ],
};

const linkBase =
  "caps inline-flex min-h-11 items-center gap-1 px-3 font-heading text-[0.95rem] font-semibold transition-colors";

export default function Nav() {
  const t = useTranslations("nav");
  const th = useTranslations("home");
  const tOrg = useTranslations("org");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 bg-paper shadow-[0_1px_2px_rgb(11_37_69/0.12)]">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2">
        <Link href="/" className="shrink-0" aria-label={tOrg("nameFull")}>
          <Image
            src="/images/fbja-logo.png"
            alt=""
            width={280}
            height={96}
            className="h-10 w-auto sm:h-11"
            priority
          />
        </Link>

        <nav aria-label={t("home")} className="ml-4 hidden flex-1 items-center lg:flex">
          {mainNavItems.map((item) => {
            const sub = dropdowns[item.key];
            const active = isActive(item.href);
            const tone = active ? "text-navy" : "text-navy/70 hover:text-navy";
            const underline = active ? "shadow-[inset_0_-3px_0_var(--color-red)]" : "";

            if (!sub) {
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${linkBase} ${tone} ${underline}`}
                >
                  {t(item.key)}
                </Link>
              );
            }

            return (
              <div key={item.key} className="group relative">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${linkBase} ${tone} ${underline}`}
                >
                  {t(item.key)}
                  <svg aria-hidden="true" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                <div className="invisible absolute left-0 top-full min-w-52 overflow-hidden rounded-b-lg bg-paper opacity-0 shadow-[0_18px_28px_-14px_rgb(11_37_69/0.45)] transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <span className="bridge-stripe" aria-hidden="true" />
                  {sub.map((s) => (
                    <Link
                      key={s.href + s.labelKey}
                      href={s.href}
                      className="flex min-h-11 items-center px-4 text-[0.95rem] text-navy hover:bg-navy/5"
                    >
                      {t(s.labelKey)}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:block">
            <LocaleSwitcher />
          </div>
          <Link
            href="/membership"
            className="caps hidden min-h-11 items-center rounded-md bg-navy px-5 font-heading text-[0.95rem] font-bold text-white transition-colors hover:bg-red sm:inline-flex"
          >
            {th("cta")}
          </Link>
          <button
            type="button"
            className="caps min-h-11 rounded-md border border-navy/30 px-4 font-heading text-[0.95rem] font-semibold text-navy lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? th("navClose") : th("navMenu")}
          </button>
        </div>
      </div>

      <span className="bridge-stripe" aria-hidden="true" />

      {open && (
        <nav
          id="mobile-nav"
          aria-label={t("home")}
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-navy/10 bg-paper px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col">
            {mainNavItems.map((item) => {
              const sub = dropdowns[item.key];
              return (
                <li key={item.key} className="border-b border-navy/10 py-1">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="caps flex min-h-11 items-center font-heading text-lg font-semibold text-navy"
                  >
                    {t(item.key)}
                  </Link>
                  {sub && (
                    <div className="mb-2 ml-3 flex flex-col">
                      {sub.map((s) => (
                        <Link
                          key={s.href + s.labelKey}
                          href={s.href}
                          onClick={() => setOpen(false)}
                          className="flex min-h-11 items-center text-navy/70"
                        >
                          {t(s.labelKey)}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <Link
            href="/membership"
            onClick={() => setOpen(false)}
            className="caps mt-4 flex min-h-12 items-center justify-center rounded-md bg-navy font-heading text-lg font-bold text-white"
          >
            {th("cta")}
          </Link>
          <div className="mt-4">
            <LocaleSwitcher />
          </div>
        </nav>
      )}
    </header>
  );
}
