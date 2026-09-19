import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/sampleData";
import { newsItems } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

export default function NewsPage() {
  const t = useTranslations("nav");
  const th = useTranslations("home");
  const locale = useLocale() as Locale;

  const [lead, ...rest] = newsItems;
  const date = (d: string) =>
    new Date(d).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <PageHead title={t("news")} />

      <div className="mx-auto max-w-6xl space-y-5 px-4 pb-16 sm:pb-20">
        {lead && (
          <article className="laminate-flat overflow-hidden">
            <Link href={`/news/${lead.slug}`} className="group grid lg:grid-cols-[1.3fr_1fr]">
              <span className="relative block aspect-video overflow-hidden bg-navy/10 lg:aspect-auto lg:min-h-80">
                <Image src={lead.image} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" priority className="object-cover" />
              </span>
              <span className="flex flex-col justify-center p-6 sm:p-9">
                <span className="text-sm font-semibold tabular-nums text-red">{date(lead.date)}</span>
                <h2 className="mt-2 font-heading text-3xl font-bold leading-tight text-navy group-hover:underline sm:text-4xl">
                  {lead.title[locale]}
                </h2>
                <span className="mt-4 text-lg text-ink/80">{lead.excerpt[locale]}</span>
                <span className="mt-5 font-semibold text-navy underline decoration-navy/30">{th("readMore")}</span>
              </span>
            </Link>
          </article>
        )}

        <ul className="laminate-flat divide-y divide-navy/15 px-6 sm:px-9">
          {rest.map((item) => (
            <li key={item.slug}>
              <Link href={`/news/${item.slug}`} className="group flex items-start gap-5 py-6">
                <span className="id-frame hidden w-32 shrink-0 sm:block">
                  <span className="relative block aspect-4/3 overflow-hidden bg-navy/10">
                    <Image src={item.image} alt="" fill sizes="128px" className="object-cover" />
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="text-sm font-semibold tabular-nums text-red">{date(item.date)}</span>
                  <h2 className="mt-1 font-heading text-2xl font-bold leading-snug text-navy group-hover:underline">
                    {item.title[locale]}
                  </h2>
                  <span className="mt-2 block max-w-prose text-ink/80">{item.excerpt[locale]}</span>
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
