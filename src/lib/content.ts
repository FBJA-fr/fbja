import type { Image } from "sanity";
import type { PortableTextBlock } from "next-sanity";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import * as sample from "@/lib/sampleData";
import type { Locale, LocaleString } from "@/lib/sampleData";
import type { NewsTopic } from "@/lib/topics";

/*
 * What the pages show. Everything is written in the admin (/admin); a published change is on the site within a minute.
 * While a type has nothing published, its sample items are shown instead; the first published item replaces them all.
 */

type Rich = Record<Locale, PortableTextBlock[]>;
type Translated<T> = Partial<Record<Locale, T | null>> | null;

export type NewsItem = {
  slug: string;
  title: LocaleString;
  excerpt: LocaleString;
  date: string;
  image: string;
  topic: NewsTopic;
  body: LocaleString | Rich;
};

/** Without a Sanity project in the environment there is nothing to ask, so the samples stay. */
const query = async <T>(groq: string, params: Record<string, string | number | null> = {}): Promise<T | null> =>
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ? client.fetch<T>(groq, params, { next: { revalidate: 60 } }) : null;

/** A language left empty in the admin shows another one rather than nothing. */
export function allLanguages<T extends { length: number }>(value: Translated<T>, empty: T): Record<Locale, T> {
  const has = (l: Locale) => (value?.[l]?.length ? value[l] : undefined);
  const any = has("fr") ?? has("en") ?? has("bn") ?? empty;
  return { fr: has("fr") ?? any, en: has("en") ?? any, bn: has("bn") ?? any };
}

// Cropped around the point of interest chosen in the admin.
const photo = (image: Image | null) =>
  image?.asset ? urlFor(image).width(1600).height(1067).fit("crop").url() : "/images/hero-press-1.jpg";

export const live = (type: string) => `_type == "${type}" && defined(slug.current) && publishedAt <= now()`;
export const newsFilter = `${live("news")} && ($topic == null || topic == $topic)`;
const newsFields = `"slug": slug.current, title, excerpt, "date": publishedAt, "image": coverImage, topic`;

type RawNews = {
  slug: string;
  title: Translated<string>;
  excerpt: Translated<string>;
  date: string;
  image: Image | null;
  topic: NewsTopic | null;
  body?: Translated<PortableTextBlock[]>;
};

const toNews = (n: RawNews): NewsItem => ({
  slug: n.slug,
  date: n.date,
  topic: n.topic ?? "association",
  title: allLanguages(n.title, ""),
  excerpt: allLanguages(n.excerpt, ""),
  image: photo(n.image),
  body: allLanguages<PortableTextBlock[]>(n.body ?? null, []),
});

const sampleNews = [...sample.newsItems].sort((a, b) => b.date.localeCompare(a.date));

/** One page of news, newest first, and how many there are in all. */
export async function getNews({ topic = null, from = 0, count }: { topic?: NewsTopic | null; from?: number; count: number }) {
  const found = await query<{ any: boolean; total: number; items: RawNews[] }>(
    `{
      "any": count(*[${live("news")}][0...1]) > 0,
      "total": count(*[${newsFilter}]),
      "items": *[${newsFilter}] | order(publishedAt desc, _id)[$from...$to]{${newsFields}}
    }`,
    { topic, from, to: from + count },
  );
  if (found?.any) return { total: found.total, items: found.items.map(toNews) };
  const matching = sampleNews.filter((n) => !topic || n.topic === topic);
  return { total: matching.length, items: matching.slice(from, from + count) as NewsItem[] };
}

export async function getNewsItem(slug: string): Promise<NewsItem | undefined> {
  const found = await query<{ any: boolean; item: RawNews | null }>(
    `{ "any": count(*[${live("news")}][0...1]) > 0, "item": *[${live("news")} && slug.current == $slug][0]{${newsFields}, body} }`,
    { slug },
  );
  if (found?.any) return found.item ? toNews(found.item) : undefined;
  return sampleNews.find((n) => n.slug === slug);
}

export type Statement = { slug: string; title: LocaleString; date: string; image?: string; pdf?: string; body?: LocaleString };

export async function getStatements(): Promise<Statement[]> {
  const items = await query<
    { slug: string; title: Translated<string>; date: string; scan: string | null; pdf: string | null; body: Translated<string> }[]
  >(
    `*[${live("statement")}] | order(publishedAt desc, _id){
      "slug": slug.current, title, "date": publishedAt, "scan": scan.asset->url, "pdf": pdf.asset->url,
      "body": { "fr": pt::text(body.fr), "en": pt::text(body.en), "bn": pt::text(body.bn) }
    }`,
  );
  if (!items?.length) return sample.statements;
  return items.map((s) => {
    const body = allLanguages(s.body, "");
    return {
      slug: s.slug,
      date: s.date,
      title: allLanguages(s.title, ""),
      image: s.scan ?? undefined,
      pdf: s.pdf ?? undefined,
      body: body.fr ? body : undefined,
    };
  });
}

export type Event = { slug: string; title: LocaleString; location: string; startDate: string };

export async function getEvents(): Promise<Event[]> {
  const items = await query<{ slug: string; title: Translated<string>; location: string | null; startDate: string }[]>(
    `*[_type == "event" && defined(slug.current) && defined(startDate)] | order(startDate desc)[0...60]{
      "slug": slug.current, title, location, startDate
    }`,
  );
  if (!items?.length) return sample.events;
  return items.map((e) => ({ ...e, title: allLanguages(e.title, ""), location: e.location ?? "" }));
}

export type PressItem = { title: LocaleString; date: string; href?: string };

export async function getPressItems(): Promise<PressItem[]> {
  const items = await query<{ title: Translated<string>; date: string; href: string | null }[]>(
    `*[_type == "pressItem" && publishedAt <= now()] | order(publishedAt desc, _id){
      title, "date": publishedAt, "href": coalesce(file.asset->url, externalLink)
    }`,
  );
  if (!items?.length) return [...sample.pressItems].sort((a, b) => b.date.localeCompare(a.date));
  return items.map((p) => ({ date: p.date, title: allLanguages(p.title, ""), href: p.href ?? undefined }));
}

export async function getGallery(): Promise<{ caption: LocaleString; image: string }[]> {
  const items = await query<{ caption: Translated<string>; image: Image }[]>(
    `*[_type == "galleryImage" && defined(image.asset)] | order(_createdAt desc)[0...60]{ caption, image }`,
  );
  if (!items?.length) return sample.galleryImages;
  return items.map((g) => ({ caption: allLanguages(g.caption, ""), image: photo(g.image) }));
}

export async function getResources(): Promise<{ title: LocaleString; type: string; href?: string }[]> {
  const items = await query<{ title: Translated<string>; extension: string | null; href: string | null }[]>(
    `*[_type == "resource"] | order(_createdAt desc){
      title, "extension": file.asset->extension, "href": coalesce(file.asset->url, externalLink)
    }`,
  );
  if (!items?.length) return sample.resources;
  return items.map((r) => ({
    title: allLanguages(r.title, ""),
    type: r.extension?.toUpperCase() ?? "WEB",
    href: r.href ?? undefined,
  }));
}
