import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/lib/sampleData";
import { pressItems } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

export default function PressPage() {
  const t = useTranslations("nav");
  const tp = useTranslations("press");
  const tf = useTranslations("footer");
  const locale = useLocale() as Locale;

  return (
    <div>
      <PageHead title={t("press")} lead={tp("intro")} />

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-16 sm:pb-20 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div className="laminate-flat px-6 sm:px-9">
          <ul className="divide-y divide-navy/15">
            {pressItems.map((p) => (
              <li key={p.title.en} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <span className="text-sm font-semibold tabular-nums text-red sm:pt-1.5">
                  {new Date(p.date).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}
                </span>
                <span className="font-heading text-xl font-semibold leading-snug text-navy">{p.title[locale]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="laminate guilloche-dark overflow-hidden text-white">
          <span className="bridge-stripe" aria-hidden="true" />
          <div className="p-6 sm:p-9">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">{tp("contactTitle")}</h2>
            <a
              href={`mailto:${tf("email")}`}
              className="mt-4 block wrap-break-word font-heading text-2xl font-bold underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              {tf("email")}
            </a>
            <p className="mt-2 text-white/80">{tf("address")}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <SampleNote />
      </div>
    </div>
  );
}
