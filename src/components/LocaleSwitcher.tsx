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
      className="flex h-11 items-center rounded-full bg-white/15 p-1 text-white"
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
          className={`h-9 min-w-11 cursor-pointer rounded-full px-2 lg:max-xl:min-w-9 lg:max-xl:px-1.5 text-[0.95rem] leading-none font-semibold transition-colors focus-visible:outline-white! ${
            locale === current
              ? "bg-white text-navy"
              : "hover:bg-white/15"
          }`}
        >
          {short}
        </button>
      ))}
    </div>
  );
}
