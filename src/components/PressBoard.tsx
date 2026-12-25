import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getPressItems } from "@/lib/content";
import type { Locale } from "@/lib/sampleData";
import { ArrowRightIcon } from "@/components/icons";

/**
 * Press releases as ruled rows, the newest one large, beside a navy panel with the press desk's contact details.
 * On the homepage (`linked`) the latest four, those without a document leading to the press room, and a photo in the panel.
 */
export default async function PressBoard({ linked = false }: { linked?: boolean }) {
  const t = await getTranslations("home");
  const tf = await getTranslations("footer");
  const locale = (await getLocale()) as Locale;
  const pressItems = await getPressItems();
  const Title = linked ? "h3" : "h2";

  return (
    <div className="grid grid-cols-1 gap-x-8 lg:gap-x-14 gap-y-8 md:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-navy/15 self-start border-y border-navy/15">
        {(linked ? pressItems.slice(0, 4) : pressItems).map((p, i) => {
          const opens = p.href || linked;
          const item = (
            <>
              <span className="font-semibold text-blue">
                {new Date(p.date).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <Title className={`leading-tight text-navy group-hover:underline group-hover:decoration-1 ${i === 0 ? "text-3xl tracking-[-0.015em] sm:text-4xl" : "text-2xl"}`}>
                {p.title[locale]}
              </Title>
              {opens && <ArrowRightIcon className="hidden h-5 w-5 self-center text-blue transition-transform group-hover:translate-x-1 sm:block" />}
            </>
          );
          const row = `group grid items-baseline gap-x-6 gap-y-1 sm:grid-cols-[8rem_1fr_auto] ${i === 0 ? "py-7" : "py-5"}`;
          return (
            <li key={p.title.en}>
              {p.href ? (
                <a href={p.href} className={row}>
                  {item}
                </a>
              ) : linked ? (
                <Link href="/press" className={row}>
                  {item}
                </Link>
              ) : (
                <div className={row}>{item}</div>
              )}
            </li>
          );
        })}
      </ul>
      <div className={`relative isolate flex flex-col items-start justify-end overflow-clip bg-navy-dark p-6 text-white sm:p-8 ${linked ? "min-h-84" : "self-start"}`}>
        {linked && (
          <>
            <Image src="/images/wide-stage-mic.jpg" alt="" fill sizes="(min-width: 1232px) 440px, (min-width: 768px) 36vw, 100vw" className="-z-2 object-cover object-[50%_35%]" />
            <div aria-hidden="true" className="absolute inset-0 -z-1 bg-linear-to-t from-navy-dark via-navy-dark/70 via-45% to-transparent to-80%" />
          </>
        )}
        <Title className="text-3xl leading-tight">{t("pressDeskTitle")}</Title>
        <p className="mb-5 mt-2 text-lg text-white/90">{t("pressDeskBody")}</p>
        <a
          href={`mailto:${tf("email")}`}
          className="inline-flex min-h-12 max-w-full items-center rounded bg-white px-3 font-bold sm:px-5 max-[20rem]:text-sm text-navy transition-colors hover:bg-red hover:text-white focus-visible:outline-white!"
        >
          {tf("email")}
        </a>
        {!linked && <p className="mt-4 text-white/85">{tf("address")}</p>}
      </div>
    </div>
  );
}
