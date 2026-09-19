import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { Locale } from "@/lib/sampleData";
import { events } from "@/lib/sampleData";
import { PinIcon } from "@/components/icons";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

export default function EventsPage() {
  const t = useTranslations("nav");
  const te = useTranslations("events");
  const locale = useLocale() as Locale;

  const [next, ...rest] = events;
  const day = (d: string) => new Date(d).toLocaleDateString(locale, { day: "numeric" });
  const month = (d: string) => new Date(d).toLocaleDateString(locale, { month: "short" });
  const year = (d: string) => new Date(d).toLocaleDateString(locale, { year: "numeric" });

  return (
    <div>
      <PageHead title={t("events")} />

      <div className="mx-auto max-w-6xl space-y-5 px-4 pb-16 sm:pb-20">
        {next && (
          <div className="laminate relative block min-h-80 overflow-hidden sm:min-h-96">
            <Image src="/images/news-assembly.jpg" alt="" fill sizes="100vw" priority className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-dark via-navy-dark/50 to-transparent" />
            <span className="caps absolute left-5 top-5 rounded-md bg-red px-3 py-1.5 font-heading text-base font-bold text-white">
              {te("next")}
            </span>
            <div className="absolute inset-x-0 bottom-0 flex items-end gap-5 p-6 sm:p-8">
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-md bg-paper text-navy">
                <span className="font-heading text-3xl font-extrabold leading-none">{day(next.startDate)}</span>
                <span className="caps mt-1 font-heading text-sm font-semibold">{month(next.startDate)}</span>
              </div>
              <div className="text-white">
                <p className="font-heading text-2xl font-bold leading-snug sm:text-4xl">{next.title[locale]}</p>
                <p className="mt-2 flex items-center gap-1.5 text-base text-white/90">
                  <PinIcon className="h-4 w-4" />
                  {next.location}
                </p>
              </div>
            </div>
          </div>
        )}

        <ul className="laminate-flat divide-y divide-navy/15 px-6 sm:px-9">
          {rest.map((e) => (
            <li key={e.slug} className="grid grid-cols-[4.5rem_1fr] items-start gap-5 py-5 sm:grid-cols-[6rem_1fr]">
              <span className="flex flex-col items-center rounded-md bg-navy py-2 text-white">
                <span className="font-heading text-3xl font-extrabold leading-none">{day(e.startDate)}</span>
                <span className="caps mt-1 font-heading text-sm font-semibold">{month(e.startDate)}</span>
                <span className="text-xs tabular-nums text-white/80">{year(e.startDate)}</span>
              </span>
              <span>
                <span className="block font-heading text-2xl font-bold leading-snug text-navy">{e.title[locale]}</span>
                <span className="mt-1 flex items-center gap-1.5 text-ink/80">
                  <PinIcon className="h-4 w-4" />
                  {e.location}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <SampleNote />
      </div>
    </div>
  );
}
