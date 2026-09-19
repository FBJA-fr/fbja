import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { committee, type CommitteeMember } from "@/lib/committee";
import { newsItems, statements, events, pressItems, partners, type Locale } from "@/lib/sampleData";
import Reveal from "@/components/Reveal";
import HomeHero from "@/components/HomeHero";
import { ArrowRightIcon } from "@/components/icons";

const partnerLogos: Record<string, string> = {
  RFI: "/images/partner-rfi.svg",
  "France 24": "/images/partner-france24.svg",
  "France Médias Monde": "/images/partner-fmm.svg",
};

const eventPhotos = ["/images/news-assembly.jpg", "/images/news-workshop.jpg", "/images/news-solidarity.jpg"];

type Program = { title: string; body: string };
type Faq = { q: string; a: string };

// Cardholders shown on the homepage: six equal cards, no ranking.
const featuredSlugs = [
  "mohammad-mahbub-hossain",
  "mohammad-arif-ullah",
  "sarder-hasan-yelias-tanim",
  "momin-bin-mahmud-ansari",
  "yeashir-arafat",
  "saiful-islam",
];

const featured = featuredSlugs
  .map((slug) => committee.find((m) => m.slug === slug))
  .filter((m): m is CommitteeMember & { photo: string } => Boolean(m?.photo));

const roleKeys: Record<string, string> = {
  "Coordinator of FBJA": "coordinator",
  "Spokesperson of FBJA": "spokesperson",
  "Member of FBJA": "member",
};

function roleKey(role: string) {
  return roleKeys[role] ?? (role.startsWith("Planning and Event") ? "planning" : "member");
}

function CardHolder({ member, role }: { member: CommitteeMember & { photo: string }; role: string }) {
  return (
    <Link href="/about/committee" className="laminate-flat group flex h-full flex-col p-3">
      <span className="id-frame block">
        <span className="relative block aspect-3/4 overflow-hidden bg-navy/10">
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 46vw"
            className="object-cover object-top"
          />
        </span>
      </span>
      <span className="mt-3 flex flex-1 flex-col">
        <span className="font-heading text-lg font-extrabold leading-tight text-navy group-hover:underline">
          {member.name}
        </span>
        <span className="mt-1 text-sm font-semibold text-red">{role}</span>
      </span>
    </Link>
  );
}

export default function Home() {
  const t = useTranslations("home");
  const tAbout = useTranslations("about");
  const tNav = useTranslations("nav");
  const tf = useTranslations("footer");
  const locale = useLocale() as Locale;
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });

  const feed = [
    ...newsItems.map((n) => ({
      key: n.slug,
      href: `/news/${n.slug}` as const,
      image: n.image,
      date: n.date,
      title: n.title[locale],
    })),
    ...statements.map((st) => ({
      key: st.slug,
      href: `/news/statements/${st.slug}` as const,
      image: st.image ?? "/images/news-generic-v2.jpg",
      date: st.date,
      title: st.title[locale],
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  const programs = t.raw("programs") as Program[];
  const faq = t.raw("faq") as Faq[];

  return (
    <div>
      <HomeHero />

      {/* Dispatches: news, events, press releases, partners */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3">
          {/* News: framed thumbnails */}
          <Reveal>
            <div className="laminate-flat flex h-full flex-col overflow-hidden">
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{tNav("news")}</h2>
                <ul className="mt-3 divide-y divide-navy/15">
                  {feed.map((n) => (
                    <li key={n.key}>
                      <Link href={n.href} className="group flex items-start gap-4 py-4">
                        <span className="id-frame block w-20 shrink-0">
                          <span className="relative block aspect-square overflow-hidden bg-navy/10">
                            <Image src={n.image} alt="" fill sizes="80px" className="object-cover object-top" />
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold tabular-nums text-red">{fmt(n.date)}</span>
                          <span className="mt-1 block font-heading text-xl font-semibold leading-snug text-navy group-hover:underline">
                            {n.title}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/news"
                  className="group mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 font-semibold text-navy underline decoration-navy/30 hover:decoration-navy"
                >
                  {t("viewAll")}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Events: photo cards */}
          <Reveal delay={80}>
            <div className="flex h-full flex-col">
              <div className="flex items-end justify-between gap-4 pb-3">
                <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{tNav("events")}</h2>
                <Link
                  href="/events"
                  className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-navy underline decoration-navy/30 hover:decoration-navy"
                >
                  {t("viewAll")}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <div className="grid flex-1 gap-5">
                {events.slice(0, 3).map((e, i) => (
                  <Link key={e.slug} href="/events" className="laminate group relative block min-h-36 overflow-hidden">
                    <Image
                      src={eventPhotos[i]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-navy-dark via-navy-dark/55 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="block text-sm font-semibold tabular-nums text-white/85">{fmt(e.startDate)}</span>
                      <span className="mt-1 block font-heading text-2xl font-bold leading-snug group-hover:underline">
                        {e.title[locale]}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Press releases */}
          <Reveal delay={160}>
            <div className="laminate-flat flex h-full flex-col overflow-hidden">
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{t("latestPress")}</h2>
                <ul className="mt-3 divide-y divide-navy/15">
                  {pressItems.slice(0, 4).map((p) => (
                    <li key={p.title.en}>
                      <Link href="/press" className="group block py-4">
                        <span className="block text-sm font-semibold tabular-nums text-red">{fmt(p.date)}</span>
                        <span className="mt-1 block font-heading text-xl font-semibold leading-snug text-navy group-hover:underline">
                          {p.title[locale]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <div className="guilloche-dark rounded-lg p-4 text-white">
                    <p className="caps font-heading text-lg font-bold">{t("pressDeskTitle")}</p>
                    <a
                      href={`mailto:${tf("email")}`}
                      className="mt-1 block wrap-break-word underline decoration-white/40 underline-offset-4 hover:decoration-white"
                    >
                      {tf("email")}
                    </a>
                    <p className="mt-2 text-sm text-white/80">{tf("address")}</p>
                  </div>
                </div>
                <Link
                  href="/press"
                  className="group inline-flex min-h-11 items-center gap-1.5 pt-3 font-semibold text-navy underline decoration-navy/30 hover:decoration-navy"
                >
                  {t("viewAll")}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Partners: logo strip */}
        <div className="mx-auto mt-5 max-w-6xl">
          <Reveal>
            <div className="laminate-flat flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{tNav("partners")}</h2>
              <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
                {partners
                  .filter((p) => partnerLogos[p.name])
                  .map((p) => (
                    <li key={p.name} className="relative h-10 w-28">
                      <Image src={partnerLogos[p.name]} alt={p.name} fill sizes="112px" className="object-contain" />
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
          <p className="mt-3 text-sm text-ink/70">{t("sampleNote")}</p>
        </div>
      </section>

      {/* Cardholders: the people behind the card */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">
                {t("teamTitle")}
              </h2>
              <Link
                href="/about/committee"
                className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-navy underline decoration-navy/30 hover:decoration-navy"
              >
                {t("viewCommittee")}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {featured.map((m) => (
                <li key={m.slug}>
                  <CardHolder member={m} role={t(`roles.${roleKey(m.role)}`)} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Back of the card: mission and programmes */}
      <section className="px-4 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="laminate guilloche-dark overflow-hidden text-white">
              <span className="bridge-stripe" aria-hidden="true" />
              <div className="grid gap-10 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
                <div>
                  <h2 className="caps font-heading text-4xl font-extrabold sm:text-5xl">{tAbout("missionTitle")}</h2>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">{tAbout("missionBody")}</p>
                  <Link
                    href="/about"
                    className="group mt-7 inline-flex min-h-11 items-center gap-1.5 font-semibold text-white underline decoration-white/40 hover:decoration-white"
                  >
                    {t("ctaSecondary")}
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>

                <dl>
                  {programs.map((p) => (
                    <div key={p.title} className="border-t border-white/20 py-5 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                      <dt className="caps font-heading text-2xl font-bold leading-tight">{p.title}</dt>
                      <dd className="mt-1.5 text-white/80 sm:mt-0">{p.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Two card actions: join, or reach the press desk */}
      <section className="px-4 pb-4 sm:pb-8">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <Reveal>
            <div className="laminate-flat h-full p-6 sm:p-9">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{t("joinTitle")}</h2>
              <p className="mt-4 max-w-lg text-lg text-ink/80">{t("joinBody")}</p>
              <Link
                href="/membership"
                className="caps mt-6 inline-flex min-h-12 items-center rounded-md bg-red px-7 font-heading text-lg font-bold text-white transition-colors hover:bg-navy"
              >
                {t("cta")}
              </Link>

              <h3 className="mt-10 font-heading text-2xl font-bold text-navy">{t("joinFaqTitle")}</h3>
              <div className="mt-3 divide-y divide-navy/15 border-y border-navy/15">
                {faq.map((item) => (
                  <details key={item.q} className="group py-1">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-red transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </summary>
                    <p className="pb-3 pr-8 text-ink/80">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="laminate h-full overflow-hidden bg-navy text-white">
              <span className="bridge-stripe" aria-hidden="true" />
              <div className="flex h-full flex-col p-6 sm:p-9">
                <h2 className="font-heading text-2xl font-bold sm:text-3xl">{t("pressDeskTitle")}</h2>
                <p className="mt-4 text-lg text-white/85">{t("pressDeskBody")}</p>
                <a
                  href={`mailto:${tf("email")}`}
                  className="mt-6 block wrap-break-word font-heading text-2xl font-bold underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  {tf("email")}
                </a>
                <p className="mt-2 text-white/75">{tf("address")}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-10">
                  <Link
                    href="/press"
                    className="caps inline-flex min-h-12 items-center rounded-md border-2 border-white px-6 font-heading text-lg font-bold transition-colors hover:bg-white hover:text-navy"
                  >
                    {tNav("press")}
                  </Link>
                  <Link
                    href="/contact"
                    className="caps inline-flex min-h-12 items-center rounded-md border-2 border-white/40 px-6 font-heading text-lg font-bold transition-colors hover:border-white"
                  >
                    {tNav("contact")}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
