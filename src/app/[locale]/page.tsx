import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import { getHomepage, getNews, getStatements } from "@/lib/content";
import { pickFirst } from "@/lib/contentTypes";
import type { Locale } from "@/lib/sampleData";
import EventBoard from "@/components/EventBoard";
import Heading from "@/components/Heading";
import JoinBand from "@/components/JoinBand";
import JsonLd from "@/components/JsonLd";
import HomeHero from "@/components/HomeHero";
import OrganisationCard from "@/components/OrganisationCard";
import MembersDirectory from "@/components/MembersDirectory";
import { committee } from "@/lib/committee";
import PressBoard from "@/components/PressBoard";
import { ArrowRightIcon } from "@/components/icons";
import { organisations } from "@/lib/organisations";
import { metadataFor, organization, siteUrl, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("home");

// One for each entry of `programs`, in the same order.
const programPhotos = ["/images/wide-film-gear.jpg", "/images/wide-reader.jpg", "/images/news-assembly.jpg", "/images/news-solidarity.jpg", "/images/wide-newspaper.jpg"];

type Program = { title: string; body: string };

export default async function Home({ params }: LocaleParams) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("home");
  const tAbout = await getTranslations("about");
  const tOrg = await getTranslations("org");
  const tOrgs = await getTranslations("organisations");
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
  const shown = statement.fallback?.[locale];
  // The first full paragraph: letters open with a short place and date line.
  const paragraphs = statement.body?.[locale].split("\n\n");
  const opening = paragraphs?.find((p) => p.length > 60) ?? paragraphs?.[0];

  const programs = t.raw("programs") as Program[];
  const vision = tAbout("visionBody").split(" ");

  return (
    <div className="*:relative">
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

      {/* Latest statement: the headline on the left, its opening lines on the right */}
      <section className="mx-auto grid max-w-308 gap-x-8 lg:gap-x-14 gap-y-6 px-4 py-10 sm:py-14 md:grid-cols-2">
        <div>
          <h2 lang={shown} className="ink-in display text-navy">
            <Link href={`/news/statements/${statement.slug}`} className="hover:underline hover:decoration-1">
              {statement.title[locale]}
            </Link>
          </h2>
          <p className="mt-5 text-lg text-ink/80">
            <span className="font-semibold text-red">{t("statementEyebrow")}</span> · {fmt(statement.date)}
          </p>
        </div>
        <div>
          {opening && (
            <p lang={shown} className="line-clamp-5 text-xl leading-relaxed text-ink text-pretty">
              {opening}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link
              href={`/news/statements/${statement.slug}`}
              className="inline-flex min-h-13 items-center rounded bg-navy px-8 text-lg font-bold text-white transition-colors hover:bg-red"
            >
              {t("readStatement")}
            </Link>
            <Link href="/news/statements" className="group inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold text-blue hover:underline">
              {t("viewAll")}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lead story large, the others beside it. On computers the photo holds still and changes with the story being read. */}
      <section className={latest.length > 1 ? "swap" : ""} style={{ "--n": latest.length } as CSSProperties}>
        <div className="swap-pin mx-auto max-w-308 px-4 pb-10 sm:pb-14">
          <Heading title={t("newsTitle")} href="/news" label={t("viewAll")} />
          <ul className="grid gap-x-8 lg:gap-x-14 gap-y-10 md:grid-cols-[1.6fr_1fr]">
            {latest.map((n, i) => (
              <li key={n.slug} style={{ "--i": i } as CSSProperties} className={i === 0 ? "md:row-span-2" : ""}>
                <Link href={`/news/${n.slug}`} className="group block">
                  <span className={`reveal relative block overflow-hidden ${i === 0 ? "aspect-4/3" : "aspect-3/2 md:aspect-video"}`}>
                    <Image
                      src={n.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 60vw, 100vw"
                      className="object-cover transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-103"
                    />
                  </span>
                  <h3 className={`mt-5 text-navy group-hover:underline group-hover:decoration-1 ${i === 0 ? "text-3xl leading-tight tracking-[-0.015em] sm:text-4xl" : "text-2xl leading-tight"}`}>
                    {n.title[locale]}
                  </h3>
                  <span className={`swap-text mt-3 max-w-xl text-lg text-ink/80 ${i === 0 ? "block" : "hidden"}`}>{n.excerpt[locale]}</span>
                  <span className="mt-2 block text-ink/75">{fmt(n.date)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Paris, from edge to edge: the photo holds still while the sentence lights up */}
      <section className="still">
        <div className="still-pin relative isolate flex min-h-[min(68svh,42rem)] items-end overflow-clip bg-navy-dark text-white">
          <Image src="/images/wide-seine.jpg" alt="" fill sizes="100vw" className="-z-2 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-1 bg-linear-to-t from-navy-dark/90 via-navy-dark/40 via-40% to-transparent to-75%" />
          <p className="display mx-auto w-full max-w-308 px-4 pb-24 pt-28 font-heading font-medium text-balance sm:pb-14">
            <span className="block max-w-4xl">
              {vision.map((word, i) => (
                <Fragment key={i}>
                  <span className="word" style={{ "--i": i / vision.length } as CSSProperties}>{word}</span>{" "}
                </Fragment>
              ))}
            </span>
          </p>
        </div>
      </section>

      <EventBoard limit={4} linked featured={picks.event} />

      {/* What the association does: cards on navy, each sliding over the one before */}
      <section className="bg-navy-dark text-white">
        <div className="mx-auto max-w-308 px-4 py-10 sm:py-14">
          <div className="grid gap-x-8 lg:gap-x-14 gap-y-4 md:grid-cols-2">
            <h2 className="display">{t("programsTitle")}</h2>
            <div>
              <p className="text-xl leading-relaxed text-white/85">{tAbout("missionBody")}</p>
              <Link href="/about" className="group mt-2 inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold hover:underline focus-visible:outline-white!">
                {t("ctaSecondary")}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
          <ul className="stack mt-8 space-y-6">
            {programs.map((p, i) => (
              <li
                key={p.title}
                style={{ "--i": i } as CSSProperties}
                className={`grid h-[min(66svh,30rem)] min-h-88 grid-cols-1 grid-rows-[1fr_auto] text-navy md:grid-cols-2 md:grid-rows-1 ${i % 2 ? "bg-mist" : "bg-white"}`}
              >
                <div className="relative md:order-last">
                  <Image src={programPhotos[i]} alt="" fill sizes="(min-width: 1232px) 600px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6 sm:p-10 md:self-center md:p-8 lg:p-14">
                  <h3 className="display">{p.title}</h3>
                  <p className="mt-3 max-w-md text-lg leading-relaxed text-ink/85 sm:text-xl">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sideways bg-[color-mix(in_srgb,var(--color-mist)_50%,white)]" style={{ "--n": committee.length } as CSSProperties}>
        <div className="sideways-pin py-10 sm:py-14">
          <div className="mx-auto w-full max-w-308 px-4">
            <Heading title={t("teamTitle")} href="/about/committee" label={t("viewCommittee")} />
          </div>
          <MembersDirectory preview />
        </div>
      </section>

      {/* Other journalists' organisations: on computers three columns that slide past each other, elsewhere rows to swipe */}
      <section className="wall bg-navy-dark text-white">
        <div className="wall-pin py-10 sm:py-14">
          <div className="mx-auto w-full max-w-308 px-4">
            <Heading title={tOrgs("title")} href="/organisations" label={t("viewAll")} light />
          </div>
          <div className="wall-columns space-y-8">
            {organisations.map(({ region, groups }) => (
              <div key={region}>
                <h3 className="mb-3 px-[max(1rem,calc(50vw-37.5rem))] text-2xl">{tOrgs(region)}</h3>
                <div className="wall-window">
                  <ul className="flex snap-x scroll-px-[max(1rem,calc(50vw-37.5rem))] gap-3 overflow-x-auto px-[max(1rem,calc(50vw-37.5rem))] pb-3 [scrollbar-color:var(--color-mist)_transparent] [scrollbar-width:thin]">
                    {groups.flatMap((g) => g.items).slice(0, 6).map((org) => (
                      <OrganisationCard key={org.slug} org={org} />
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-308 px-4 py-10 sm:py-14">
          <Heading title={t("latestPress")} href="/press" label={t("viewAll")} />
          <PressBoard linked />
        </div>
      </section>

      <JoinBand />
    </div>
  );
}
