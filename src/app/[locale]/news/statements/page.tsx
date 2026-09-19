import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { Locale } from "@/lib/sampleData";
import { statements } from "@/lib/sampleData";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

export default function StatementsPage() {
  const t = useTranslations("nav");
  const th = useTranslations("home");
  const locale = useLocale() as Locale;

  return (
    <div>
      <PageHead title={t("statements")} />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <ul className="laminate-flat divide-y divide-navy/15 px-6 sm:px-9">
          {statements.map((s) => (
            <li key={s.slug}>
              <Link href={`/news/statements/${s.slug}`} className="group flex items-start gap-5 py-6">
                <span className="id-frame w-20 shrink-0 sm:w-24">
                  <span className="relative block aspect-3/4 overflow-hidden bg-navy/10">
                    {s.image && (
                      <Image src={s.image} alt="" fill sizes="96px" className="object-cover object-top" />
                    )}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="text-sm font-semibold tabular-nums text-red">
                    {new Date(s.date).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
                  </span>
                  <h2 className="mt-1 font-heading text-2xl font-bold leading-snug text-navy group-hover:underline">
                    {s.title[locale]}
                  </h2>
                  <span className="mt-2 block font-semibold text-navy underline decoration-navy/30">
                    {th("readStatement")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <SampleNote />
      </div>
    </div>
  );
}
