import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/lib/sampleData";
import { resources } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

export default function ResourcesPage() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;

  return (
    <div>
      <PageHead title={t("resources")} />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <div className="laminate-flat px-6 sm:px-9">
          <ul className="divide-y divide-navy/15">
            {resources.map((r) => (
              <li key={r.title.en} className="flex items-center justify-between gap-4 py-5">
                <span className="font-heading text-xl font-semibold text-navy">{r.title[locale]}</span>
                <span className="caps shrink-0 rounded-md bg-navy px-3 py-1 font-heading text-sm font-semibold text-white">
                  {r.type}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <SampleNote />
      </div>
    </div>
  );
}
