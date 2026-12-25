import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getEvents } from "@/lib/content";
import { pickFirst } from "@/lib/contentTypes";
import type { Locale } from "@/lib/sampleData";
import { PinIcon } from "@/components/icons";

/** The next event as a large photo card, the others as pale tiles with the day at the bottom: upcoming first, then past, newest first. `featured`, an id, takes the large card. */
export default async function EventBoard({ limit, linked = false, featured }: { limit?: number; linked?: boolean; featured?: string }) {
  const t = await getTranslations("events");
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

  const leadCard = (
    <>
      {/* The whole photo in its own proportions, fading into the card's navy where the card goes on. */}
      <span className={`absolute right-0 top-0 aspect-3/2 w-full overflow-hidden ${limit ? "" : "lg:h-full lg:w-auto"}`}>
        <Image
          src="/images/news-workshop.jpg"
          alt=""
          fill
          sizes={limit ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 660px, 100vw"}
          className="object-cover transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-linear-to-t from-navy-dark via-navy-dark/60 via-45% to-navy/10" />
        {!limit && <span className="absolute inset-0 bg-linear-to-r from-navy-dark to-transparent to-60% max-lg:hidden" />}
      </span>
      <span className="relative flex flex-wrap items-center gap-2 text-sm font-bold">
        <span className="rounded-full bg-red px-3.5 py-1.5">{isPast(lead) ? t("past") : t("next")}</span>
        {!isPast(lead) && (
          <span className="rounded-full border border-white/30 bg-navy-dark/50 px-3.5 py-1.5 backdrop-blur-md first-letter:uppercase">
            {countdown}
          </span>
        )}
      </span>
      <span className="relative mt-auto flex items-end gap-4 pt-16 font-heading">
        <span className="font-bold leading-[0.8] tracking-[-0.05em] text-7xl sm:leading-[0.8]">
          {part(lead.startDate, { day: "numeric" })}
        </span>
        <span className="text-xl font-semibold leading-tight sm:text-2xl">
          <span className="block first-letter:uppercase">{part(lead.startDate, { month: "long" })}</span>
          <span className="block text-white/80">{part(lead.startDate, { year: "numeric" })}</span>
        </span>
      </span>
      <Title className="relative mt-6 text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
        {lead.title[locale]}
      </Title>
      <span className="relative mt-2 flex items-center gap-1.5 text-lg text-white/90">
        <PinIcon className="h-4 w-4 shrink-0" />
        {lead.location}
      </span>
    </>
  );
  const leadClass = `group relative flex h-full min-h-88 flex-col overflow-hidden bg-navy-dark p-6 text-white sm:p-8 sm:max-lg:aspect-3/2 ${limit ? "" : "lg:min-h-110"}`;

  return (
    <ul className="stagger grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
      <li className={limit ? "sm:col-span-3 lg:col-span-2" : "sm:col-span-3 lg:col-span-5"}>
        {linked ? (
          <Link href="/events" className={leadClass}>
            {leadCard}
          </Link>
        ) : (
          <div className={leadClass}>{leadCard}</div>
        )}
      </li>

      {rest.map((e) => {
        // The day stands at the bottom like the portraits in the committee; past days are pale.
        const tile = (
          <>
            <span className="block text-sm leading-snug text-ink/80">
              <span className="block first-letter:uppercase">{part(e.startDate, { month: "long", year: "numeric" })}</span>
              {isPast(e) && t("past")}
            </span>
            <Title className="mt-1.5 text-xl font-bold leading-tight text-balance">{e.title[locale]}</Title>
            <span className="mt-2.5 text-ink/80">{e.location}</span>
            <span
              className={`mt-auto pt-8 font-heading font-bold leading-none tracking-[-0.05em] text-6xl ${isPast(e) ? "text-navy/25" : ""}`}
            >
              {part(e.startDate, { day: "numeric" })}
            </span>
          </>
        );
        const tileClass = "flex h-full min-h-60 flex-col bg-mist/40 px-5 pb-7 pt-8 text-center text-navy";
        return (
          <li key={e.slug}>
            {linked ? (
              <Link href="/events" className={`sweep ${tileClass}`}>
                {tile}
              </Link>
            ) : (
              <div className={tileClass}>{tile}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
