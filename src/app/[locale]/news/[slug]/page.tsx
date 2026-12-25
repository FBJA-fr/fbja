import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { getNews, getNewsItem } from "@/lib/content";
import type { Locale } from "@/lib/sampleData";
import Heading from "@/components/Heading";
import { Tile, Tiles } from "@/components/Tile";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { organization, pageMetadata, siteUrl, summary } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Built on the first visit, then kept until something is published.
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const item = await getNewsItem(slug);
  if (!item) return {};
  const loc = locale as Locale;
  return pageMetadata(locale, `/news/${slug}`, {
    title: item.title[loc],
    description: summary(item.excerpt[loc] || item.body[loc]),
    image: item.image,
    published: item.date,
    index: Boolean(item.id), // samples have no id
  });
}

export default async function NewsDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const item = await getNewsItem(slug);
  if (!item) notFound();

  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: "nav" });
  const th = await getTranslations({ locale, namespace: "home" });
  const tNews = await getTranslations({ locale, namespace: "news" });
  // Same topic first, then the latest of any topic.
  const [related, latest] = await Promise.all([getNews({ topic: item.topic, count: 4 }), getNews({ count: 4 })]);
  const others = [...new Map([...related.items, ...latest.items].map((n) => [n.slug, n])).values()]
    .filter((n) => n.slug !== slug)
    .slice(0, 3);
  const body = item.body[loc];
  const date = new Date(item.date).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      {item.id && (
        <JsonLd
          data={{
            "@type": "NewsArticle",
            headline: item.title[loc],
            description: summary(item.excerpt[loc]),
            image: new URL(item.image, siteUrl).href,
            datePublished: item.date,
            inLanguage: locale,
            mainEntityOfPage: `${siteUrl}/${locale}/news/${slug}`,
            author: organization,
            publisher: organization,
          }}
        />
      )}
      <PageHead title={item.title[loc]} lead={`${tNews(`topics.${item.topic}`)} · ${date}`} back={{ href: "/news", label: t("news") }} long />

      <article className="mx-auto max-w-5xl px-4">
        <div className="relative aspect-3/2 w-full sm:aspect-video overflow-hidden">
          <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
        </div>
        <div className="article mx-auto max-w-prose space-y-5 py-8 text-lg leading-relaxed text-ink/85 sm:py-12">
          <p className="text-xl font-semibold leading-relaxed text-navy">{item.excerpt[loc]}</p>
          {body.split("\n\n").map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
        </div>
      </article>

      <section className="pt-4">
        <div className="mx-auto max-w-308 px-4">
          <Heading title={tNews("readNext")} href="/news" label={th("viewAll")} />
        </div>
        <Tiles cols={3}>
          {others.map((n) => (
            <Tile
              key={n.slug}
              as="h3"
              href={`/news/${n.slug}`}
              kicker={new Date(n.date).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" })}
              title={n.title[loc]}
              photo={n.image}
            />
          ))}
        </Tiles>
      </section>
    </div>
  );
}
