"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const labels: Record<string, { short: string; name: string }> = {
  fr: { short: "FR", name: "Français" },
  en: { short: "EN", name: "English" },
  bn: { short: "বাং", name: "বাংলা" },
};

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex items-center" role="group" aria-label="Language">
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          title={labels[l].name}
          aria-label={labels[l].name}
          aria-current={l === locale ? "true" : undefined}
          onClick={() => router.replace(pathname, { locale: l })}
          className={`min-h-11 min-w-11 rounded-md px-2 font-heading text-[0.95rem] font-semibold transition-colors ${
            l === locale ? "text-navy shadow-[inset_0_-3px_0_var(--color-navy)]" : "text-navy/60 hover:text-navy"
          }`}
        >
          {labels[l].short}
        </button>
      ))}
    </div>
  );
}
