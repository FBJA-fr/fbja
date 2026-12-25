import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getEvents } from "@/lib/content";
import { pickFirst } from "@/lib/contentTypes";
import type { Locale } from "@/lib/sampleData";
import Heading from "@/components/Heading";
import { PinIcon } from "@/components/icons";

/**
 * The next event large, the others as ruled lines: upcoming first, then past, newest first. `featured`, an id, takes the large place.
 * `linked` is the homepage version: a whole section, where the photo grows from a card to the full window (.unfold in globals.css).
 */
export default async function EventBoard({ limit, linked = false, featured }: { limit?: number; linked?: boolean; featured?: string }) {
  const t = await getTranslations("events");
  const tNav = await getTranslations("nav");
  const tHome = await getTranslations("home");
  const locale = (await getLocale()) as Locale;
  const events = await getEvents();

  const today = new Date().toISOString().slice(0, 10);
  const byDate = [...events].sort((a, b) => a.startDate.localeCompare(b.startDate));
  const isPast = (e: (typeof events)[number]) => e.startDate < today;
  const ordered = [...byDate.filter((e) => !isPast(e)), ...byDate.filter(isPast).reverse()];
  // shortcut: the events page stops at 16, give it pages like the news once older ones must stay reachable
  const [lead, ...rest] = pickFirst(ordered, featured).slice(0, limit ?? 16);
  if (!lead) return null;

  const part = (d: string, options: Intl.DateTimeFormatOptions) => new Date(d).toLocaleDateString(locale, options);
  const daysLeft = Math.round((Date.parse(lead.startDate) - Date.parse(today)) / 86_400_000);
  const countdown = new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(daysLeft, "day");
  const Title = linked ? "h3" : "h2";

  const photo = lead.image ?? "/images/news-workshop.jpg";
  const status = isPast(lead) ? t("past") : `${t("next")}, ${countdown}`;
  const statusColor = isPast(lead) ? "text-ink/75" : "text-red";

  const homeText = (light: boolean) => (
    <div className="unfold-text mx-auto flex w-full max-w-308 flex-col justify-between gap-6 px-4 pb-24 pt-10 sm:pb-14">
      <Heading title={tNav("events")} href="/events" label={tHome("viewAll")} light={light} />
      <Link href="/events" className={`unfold-lead block md:max-w-[42vw] xl:max-w-136 ${light ? "text-white" : "text-navy"}`}>
        <span className="flex items-end gap-3 font-heading font-medium sm:gap-5">
          <span className="unfold-day">{part(lead.startDate, { day: "numeric" })}</span>{" "}
          <span className="display">
            <span className="block">{part(lead.startDate, { month: "long" })}</span> <span className="block">{part(lead.startDate, { year: "numeric" })}</span>
          </span>
        </span>
        <h3 className="unfold-title display mt-6">{lead.title[locale]}</h3>
        <span className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-lg">
          {lead.location && (
            <span className="flex items-center gap-1.5">
              <PinIcon className="h-4 w-4 shrink-0" />
              {lead.location}
            </span>
          )}
          <span className={`font-semibold ${light ? "" : statusColor}`}>{status}</span>
        </span>
      </Link>
    </div>
  );

  const rows = rest.length > 0 && (
    <ul className="stagger divide-y divide-navy/15 border-y border-navy/15">
      {rest.map((e) => {
        const row = (
          <>
            <span className="flex items-center gap-3 text-blue">
              <span className="font-heading text-5xl font-medium leading-none lining-nums sm:text-6xl">{part(e.startDate, { day: "numeric" })}</span>{" "}
              <span className="font-semibold leading-tight">
                <span className="block">{part(e.startDate, { month: "long" })}</span> <span className="block">{part(e.startDate, { year: "numeric" })}</span>
              </span>
            </span>
            <Title className="text-2xl leading-tight text-navy group-hover:underline group-hover:decoration-1 sm:text-3xl">{e.title[locale]}</Title>
            <span className="text-ink/80 md:max-w-56 md:text-right">
              {e.location}
              {isPast(e) && <span className="block text-sm">{t("past")}</span>}
            </span>
          </>
        );
        const rowClass = "group grid items-center gap-x-8 gap-y-2 py-5 md:grid-cols-[12rem_1fr_auto]";
        return (
          <li key={e.slug}>
            {linked ? (
              <Link href="/events" className={rowClass}>
                {row}
              </Link>
            ) : (
              <div className={rowClass}>{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );

  if (linked)
    return (
      <>
        <section className="unfold">
          <div className="unfold-pin relative isolate flex bg-white min-h-[min(100svh,46rem)] overflow-clip">
            {homeText(false)}
            <div className="unfold-photo pointer-events-none absolute inset-0 flex">
              <Image src={photo} alt="" fill sizes="100vw" className="object-cover" />
              <div className="photo-shade absolute inset-0" />
              <div inert aria-hidden="true" className="relative flex w-full">
                {homeText(true)}
              </div>
            </div>
          </div>
        </section>
        {rows && (
          <div className="bg-white">
            <div className="mx-auto max-w-308 px-4 py-10 sm:py-14">{rows}</div>
          </div>
        )}
      </>
    );

  return (
    <>
      <div className="mb-8 grid items-center gap-6 sm:mb-10 md:grid-cols-12 md:gap-10 lg:gap-14">
        <span className="reveal relative block aspect-3/2 overflow-hidden md:col-span-7">
          <Image src={photo} alt="" fill sizes="(min-width: 1232px) 690px, (min-width: 768px) 58vw, 100vw" className="object-cover" />
        </span>
        <div className="md:col-span-5">
          <Title className="display text-navy">{lead.title[locale]}</Title>
          <p className="mt-5 text-xl font-semibold text-navy">{part(lead.startDate, { day: "numeric", month: "long", year: "numeric" })}</p>
          <p className="mt-1 flex items-center gap-1.5 text-lg text-ink/80">
            <PinIcon className="h-4 w-4 shrink-0" />
            {lead.location}
          </p>
          <p className={`mt-4 font-semibold ${statusColor}`}>{status}</p>
        </div>
      </div>
      {rows}
    </>
  );
}
