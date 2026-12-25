import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getHomepage, getNews, getStatements } from "@/lib/content";
import { pickFirst } from "@/lib/contentTypes";
import { partners, type Locale } from "@/lib/sampleData";
import EventBoard from "@/components/EventBoard";
import Heading from "@/components/Heading";
import JsonLd from "@/components/JsonLd";
import HomeHero from "@/components/HomeHero";
import MembersDirectory from "@/components/MembersDirectory";
import PressBoard from "@/components/PressBoard";
import { ArrowRightIcon } from "@/components/icons";
import { metadataFor, organization, siteUrl, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("home");

const partnerLogos: Record<string, string> = {
  RFI: "/images/partner-rfi.svg",
  "France 24": "/images/partner-france24.svg",
  "France Médias Monde": "/images/partner-fmm.svg",
};

type Program = { title: string; body: string };

export default async function Home({ params }: LocaleParams) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("home");
  const tAbout = await getTranslations("about");
  const tNav = await getTranslations("nav");
  const tOrg = await getTranslations("org");
  const tf = await getTranslations("footer");
  const locale = (await getLocale()) as Locale;
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });

  const [news, statements, { hero, ...picks }] = await Promise.all([
    getNews({ count: Infinity }),
    getStatements(),
    getHomepage(),
  ]);
  const latest = pickFirst(news.items, picks.news).slice(0, 3);
  const [statement] = pickFirst(statements, picks.statement);
  // The first full paragraph: letters open with a short place and date line.
  const paragraphs = statement.body?.[locale].split("\n\n");
  const opening = paragraphs?.find((p) => p.length > 60) ?? paragraphs?.[0];

  const programs = t.raw("programs") as Program[];


  return (
    <div>
      <JsonLd
        data={{
          ...organization,
          name: tOrg("nameFull"),
          alternateName: ["FBJA", "France Bangladesh Journalists Association"],
          description: t("heroSubtitle"),
          logo: `${siteUrl}/images/fbja-logo.png`,
          email: tf("email"),
          address: {
            "@type": "PostalAddress",
            streetAddress: "43 Rue des Panoyaux",
            postalCode: "75020",
            addressLocality: "Paris",
            addressCountry: "FR",
          },
        }}
      />
      {/* The name search engines show above the address */}
      <JsonLd data={{ "@type": "WebSite", name: "France Bangladesh Journalists Association", alternateName: "FBJA", url: `${siteUrl}/` }} />
      <HomeHero slides={hero} />

      {/* Latest statement: the section title centred between two fading lines, then the headline as the focus */}
      <section className="bg-[radial-gradient(60%_90%_at_50%_0%,var(--color-mist),transparent)] py-10 text-center sm:py-14">
        <div className="mx-auto flex max-w-308 items-center gap-4 overflow-x-clip px-4 sm:gap-6">
          <span aria-hidden="true" className="band-left h-0.5 flex-1 bg-linear-to-l from-red to-transparent" />
          <span aria-hidden="true" className="h-6 w-1.5 -skew-x-[20deg] bg-red" />
          <h2 className="text-2xl font-bold leading-tight tracking-[-0.02em] text-navy sm:text-3xl">{t("statementEyebrow")}</h2>
          <span aria-hidden="true" className="h-6 w-1.5 -skew-x-[20deg] bg-navy" />
          <span aria-hidden="true" className="band-right h-0.5 flex-1 bg-linear-to-r from-navy to-transparent" />
        </div>
        <div className="mx-auto max-w-5xl px-4">
          <h3 className="ink-in mt-6 text-3xl font-bold leading-tight tracking-[-0.025em] text-navy text-balance sm:mt-8 sm:text-4xl sm:leading-tight lg:text-5xl lg:leading-[1.12]">
            <span>{statement.title[locale]}</span>
          </h3>
          <p className="mt-4 text-ink/80">{fmt(statement.date)}</p>
          {opening && (
            <p className="mx-auto mt-5 line-clamp-5 max-w-3xl text-lg leading-relaxed text-ink/85 text-pretty">
              {opening}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            <Link
              href={`/news/statements/${statement.slug}`}
              className="group inline-flex min-h-12 items-center gap-2 rounded bg-navy px-6 font-bold text-white transition-colors hover:bg-red"
            >
              {t("readStatement")}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/news/statements" className="inline-flex min-h-11 items-center font-semibold text-blue hover:underline">
              {t("viewAll")}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-308 px-4 py-10 sm:py-14">
        <Heading title={t("newsTitle")} href="/news" label={t("viewAll")} />
        {/* Lead story large on the left, the others stacked beside it */}
        <ul className="grid gap-3 lg:grid-cols-[1.25fr_1fr]">
          {latest.map((n, i) => (
            <li key={n.slug} className={i === 0 ? "lg:row-span-2" : ""}>
              <Link
                href={`/news/${n.slug}`}
                className={`tile flex h-full bg-mist/40 focus-visible:-outline-offset-4! ${i === 0 ? "flex-col" : "max-sm:flex-col"}`}
              >
                <span className={`frame relative block overflow-hidden aspect-3/2 ${i === 0 ? "" : "shrink-0 sm:order-last sm:w-2/5 sm:self-end lg:w-1/2"}`}>
                  <Image src={n.image} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 100vw"} className="object-cover" />
                </span>
                <span
                  className={
                    i === 0
                      ? "block px-5 pb-7 pt-5 sm:px-7"
                      : "flex min-w-0 flex-1 flex-col justify-center px-5 py-5 lg:px-6"
                  }
                >
                  <span className="block text-sm font-semibold text-blue">{fmt(n.date)}</span>
                  <h3 className={`mt-1.5 font-bold leading-tight tracking-[-0.02em] text-navy ${i === 0 ? "text-2xl" : "text-lg sm:text-xl"}`}>
                    {n.title[locale]}
                  </h3>
                  {i === 0 && <span className="mt-2 block max-w-xl text-ink/80">{n.excerpt[locale]}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-308 px-4 py-10 sm:py-14">
        <Heading title={tNav("events")} href="/events" label={t("viewAll")} />
        <EventBoard limit={4} linked featured={picks.event} />
      </section>

      {/* Mission beside the group photo, programmes underneath */}
      <section className="mx-auto max-w-308 px-4 py-10 sm:py-14">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-14">
          <div className="frame relative aspect-video overflow-hidden">
            <Image src="/images/hero-v5.jpg" alt="" fill sizes="(min-width: 1232px) 572px, (min-width: 1024px) 50vw, 100vw" className="settle object-cover" />
          </div>
          <div>
            <Heading title={tAbout("missionTitle")} />
            <p className="text-lg leading-relaxed text-ink/85 xl:text-xl xl:leading-relaxed">{tAbout("missionBody")}</p>
            <Link href="/about" className="group mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-blue hover:underline">
              {t("ctaSecondary")}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <ul className="stagger mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
          {programs.map((p) => (
            <li key={p.title}>
              <h3 className="text-lg font-bold leading-snug text-navy">{p.title}</h3>
              <p className="mt-1.5 text-ink/80">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist/50">
        <div className="mx-auto max-w-308 px-4 py-10 sm:py-14">
          <Heading title={t("teamTitle")} href="/about/committee" label={t("viewCommittee")} />
          <MembersDirectory preview />
        </div>
      </section>

      <section className="mx-auto max-w-308 px-4 py-10 sm:py-14">
        <Heading title={t("latestPress")} href="/press" label={t("viewAll")} />
        <PressBoard linked />
      </section>

      <section className="mx-auto max-w-308 px-4 py-4">
        <div className="grid bg-red text-white md:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col items-start justify-center p-6 sm:p-10">
            <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">{t("joinTitle")}</h2>
            <p className="mt-3 max-w-lg text-lg leading-relaxed">{t("joinBody")}</p>
            <Link
              href="/membership"
              className="mt-5 inline-flex min-h-12 items-center rounded bg-white px-7 text-lg font-bold text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-white!"
            >
              {t("cta")}
            </Link>
          </div>
          <div className="frame relative aspect-3/2 overflow-hidden max-md:order-first">
            <Image src="/images/news-members.jpg" alt="" fill sizes="(min-width: 768px) 44vw, 100vw" className="settle object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-308 px-4 py-10 sm:py-14">
        <Heading title={tNav("partners")} />
        <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
          {partners
            .filter((p) => partnerLogos[p.name])
            .map((p) => (
              <li key={p.name}>
                <Image src={partnerLogos[p.name]} alt={p.name} width={160} height={56} className="h-11 w-auto max-w-40" />
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
