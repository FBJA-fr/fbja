"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const languages = [
  { locale: "en", short: "EN", name: "English" },
  { locale: "bn", short: "বাংলা", name: "বাংলা" },
  { locale: "fr", short: "FR", name: "Français" },
] as const;

export default function LocaleSwitcher() {
  const current = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className="flex h-11 items-center text-navy transition-colors in-data-clear:text-white"
      role="group"
      aria-label="Language"
    >
      {languages.map(({ locale, short, name }) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-label={name}
          aria-current={locale === current ? "true" : undefined}
          onClick={() => router.replace(pathname, { locale })}
          className={`h-11 min-w-11 cursor-pointer px-2 text-[0.95rem] font-semibold underline-offset-[0.4em] decoration-2 transition-opacity focus-visible:-outline-offset-4! focus-visible:outline-current! lg:max-xl:min-w-9 lg:max-xl:px-1.5 ${
            locale === current
              ? "underline"
              : "opacity-75 hover:opacity-100"
          }`}
        >
          {short}
        </button>
      ))}
    </div>
  );
}
