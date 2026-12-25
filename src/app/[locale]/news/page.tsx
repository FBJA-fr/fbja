import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRightIcon } from "@/components/icons";
import PageHead from "@/components/PageHead";
import { Tile, Tiles } from "@/components/Tile";
import { getNews } from "@/lib/content";
import type { Locale } from "@/lib/sampleData";
import { newsTopics } from "@/lib/topics";
import { pageMetadata, type LocaleParams } from "@/lib/seo";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** The topic and page number asked for in the address. */
async function asked(searchParams: SearchParams) {
  const query = await searchParams;
  return {
    topic: newsTopics.find((name) => name === query.topic) ?? null,
    page: Math.max(1, Number.parseInt(String(query.page), 10) || 1),
  };
}

export async function generateMetadata({ params, searchParams }: LocaleParams & { searchParams: SearchParams }) {
  const { locale } = await params;
  const { topic, page } = await asked(searchParams);
  const t = await getTranslations({ locale, namespace: "seo.news" });
  const tNews = await getTranslations({ locale, namespace: "news" });
  const query = new URLSearchParams({ ...(topic && { topic }), ...(page > 1 && { page: String(page) }) }).toString();
  const title = [t("title"), topic && tNews(`topics.${topic}`), page > 1 && page].filter(Boolean).join(" · ");
  return pageMetadata(locale, `/news${query && `?${query}`}`, { title, description: t("description") });
}

const PER_PAGE = 10; // one large story and three rows of three

/** All news, newest first: topics to filter by, a large story, tiles, then page numbers. Topic and page are in the address, so any view can be shared. */
export default async function NewsPage({ params, searchParams }: LocaleParams & { searchParams: SearchParams }) {
  setRequestLocale((await params).locale);
  const { topic, page } = await asked(searchParams);

  const t = await getTranslations("news");
  const tNav = await getTranslations("nav");
  const locale = (await getLocale()) as Locale;
  const { items, total } = await getNews({ topic, from: (page - 1) * PER_PAGE, count: PER_PAGE });
  const [lead, ...rest] = items;
  if (!lead && page > 1) notFound();

  const pages = Math.ceil(total / PER_PAGE);
  // First, last and the ones around the current page; a gap in the numbers is shown as an ellipsis.
  const shown = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  const href = (name: string | null, n = 1) => ({
    pathname: "/news",
    query: { ...(name && { topic: name }), ...(n > 1 && { page: n }) },
  });
  const date = (d: string) => new Date(d).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

  const chip = (on: boolean) =>
    `inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-5 font-semibold transition-colors ${
      on ? "bg-navy text-white" : "bg-mist/60 text-navy hover:bg-mist"
    }`;
  const step = "flex h-11 min-w-11 items-center justify-center rounded border px-2 font-semibold transition-colors";

  return (
    <div>
      <PageHead title={tNav("news")} />

      <nav aria-label={t("topicsLabel")} className="mx-auto max-w-308 px-4 pb-5">
        <ul className="flex flex-wrap gap-2">
          {[null, ...newsTopics].map((name) => (
            <li key={name}>
              <Link href={href(name)} aria-current={name === topic ? "true" : undefined} className={chip(name === topic)}>
                {name ? t(`topics.${name}`) : t("all")}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {lead ? (
        <div className="mx-auto max-w-308 px-4 pb-3">
          <Link href={`/news/${lead.slug}`} className="tile grid bg-mist/40 text-navy focus-visible:-outline-offset-4! lg:grid-cols-[1.25fr_1fr]">
            <span className="frame relative block aspect-3/2 overflow-hidden">
              <Image src={lead.image} alt="" fill loading="eager" sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover" />
            </span>
            <span className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <span className="text-sm font-semibold text-blue">
                {t(`topics.${lead.topic}`)} · {date(lead.date)}
              </span>
              <h2 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.02em] text-balance sm:text-3xl">{lead.title[locale]}</h2>
              <span className="mt-3 text-lg leading-relaxed text-ink/80">{lead.excerpt[locale]}</span>
            </span>
          </Link>
        </div>
      ) : (
        <p className="mx-auto max-w-308 px-4 pb-14 text-lg text-ink/80">{t("none")}</p>
      )}

      <Tiles cols={3}>
        {rest.map((item) => (
          <Tile
            key={item.slug}
            href={`/news/${item.slug}`}
            kicker={`${t(`topics.${item.topic}`)} · ${date(item.date)}`}
            title={item.title[locale]}
            body={item.excerpt[locale]}
            photo={item.image}
          />
        ))}
      </Tiles>

      {pages > 1 && (
        <nav aria-label={t("pagesLabel")} className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
          <ul className="flex flex-wrap items-center justify-center gap-2 text-navy">
            {page > 1 && (
              <li>
                <Link href={href(topic, page - 1)} aria-label={t("previous")} className={`${step} border-navy/30 hover:bg-navy hover:text-white`}>
                  <ArrowRightIcon className="h-5 w-5 rotate-180" />
                </Link>
              </li>
            )}
            {shown.map((n, i) => (
              <li key={n} className="flex items-center gap-2">
                {i > 0 && n - shown[i - 1] > 1 && <span aria-hidden="true">…</span>}
                <Link
                  href={href(topic, n)}
                  aria-current={n === page ? "page" : undefined}
                  className={`${step} ${n === page ? "border-navy bg-navy text-white" : "border-navy/30 hover:bg-navy hover:text-white"}`}
                >
                  {n.toLocaleString(locale)}
                </Link>
              </li>
            ))}
            {page < pages && (
              <li>
                <Link href={href(topic, page + 1)} aria-label={t("following")} className={`${step} border-navy/30 hover:bg-navy hover:text-white`}>
                  <ArrowRightIcon className="h-5 w-5" />
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </div>
  );
}
