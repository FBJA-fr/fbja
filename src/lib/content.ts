import { draftMode } from "next/headers";
import { configured, latest, rowFields, supabase, type Row } from "@/lib/supabase";
import * as sample from "@/lib/sampleData";
import type { LocaleString } from "@/lib/sampleData";
import { contentType, defaultHero, type TypeName } from "@/lib/contentTypes";
import type { NewsTopic } from "@/lib/topics";

/*
 * What the pages show. Everything is written in the admin (/admin); a published change is on the site at once.
 * While a type has nothing published, its sample items are shown instead; the first published item replaces them all. The gallery has no samples.
 * In the admin's preview (Next.js draft mode) drafts and items dated in the future show too, for that browser only.
 */

const today = () => new Date().toISOString().slice(0, 10);

/** A field is null when it was left empty. */
type Item<T> = { id: string; slug: string; date: string } & { [K in keyof T]: T[K] | null };

/**
 * Items of one type, with their fields beside id, slug and date; the filters are PostgREST's and do not apply in the preview.
 * Without Supabase in the environment there are none, so the samples stay.
 */
async function rows<T>(type: TypeName, filters: string, without?: string): Promise<Item<T>[]> {
  if (!configured) return [];
  const { fields, date } = contentType(type);

  if ((await draftMode()).isEnabled) {
    const res = await supabase(`/rest/v1/content?type=eq.${type}&order=created_at.desc&select=${rowFields}`, { cache: "no-store" });
    const items = ((await res.json()) as Row[])
      .map(latest)
      .map((r) => ({ ...r.data, id: r.id, slug: r.slug, date: r.date ?? today() }) as Item<T>);
    return date ? items.sort((a, b) => b.date.localeCompare(a.date)) : items;
  }

  const select = ["id", "slug", "date", ...fields.filter((f) => f.name !== without).map((f) => `${f.name}:data->${f.name}`)];
  const res = await supabase(`/rest/v1/content?type=eq.${type}&published=is.true&${filters}&select=${select}`, {
    next: { revalidate: 60, tags: ["content"] },
  });
  return res.json();
}

/** Newest first, without those dated in the future. */
const byDate = () => `date=lte.${today()}&order=date.desc,id`;
const byCreation = "order=created_at.desc";

type Homepage = { hero: string[]; statement?: string; news?: string; event?: string };

/** Hero photos and the ids of picked items. */
export async function getHomepage(): Promise<Homepage> {
  const [row] = await rows<Homepage>("homepage", byCreation);
  return {
    hero: row?.hero?.length ? row.hero : defaultHero,
    statement: row?.statement ?? undefined,
    news: row?.news ?? undefined,
    event: row?.event ?? undefined,
  };
}

export type NewsItem = {
  id?: string;
  slug: string;
  title: LocaleString;
  excerpt: LocaleString;
  date: string;
  image: string;
  topic: NewsTopic;
  body: LocaleString;
};

/** A language left empty in the admin shows another one rather than nothing. */
export function allLanguages(value: Partial<LocaleString> | null | undefined): LocaleString {
  // French puts a space before these signs; a fixed one keeps them from starting a line.
  const fr = value?.fr?.replace(/ (?=[:;!?»])/g, "\u00a0");
  const any = fr || value?.en || value?.bn || "";
  return { fr: any, en: value?.en || any, bn: value?.bn || any };
}

const sampleNews = sample.newsItems.map((n) => ({ ...n, title: allLanguages(n.title) })).sort((a, b) => b.date.localeCompare(a.date)) as NewsItem[];

type NewsFields = Pick<NewsItem, "title" | "excerpt" | "image" | "topic" | "body">;

const toNews = (n: Item<NewsFields>): NewsItem => ({
  ...n,
  title: allLanguages(n.title),
  excerpt: allLanguages(n.excerpt),
  body: allLanguages(n.body),
  // Only a draft can miss these two.
  topic: n.topic ?? "association",
  image: n.image ?? "/images/hero-press-1.jpg",
});

// shortcut: reads the whole list and pages it here, ask the database for one page before 1000 articles (its row limit)
async function allNews() {
  const found = await rows<NewsFields>("news", byDate(), "body");
  return found.length ? found.map(toNews) : sampleNews;
}

/** One page of news, newest first, and how many there are in all. */
export async function getNews({ topic = null, from = 0, count }: { topic?: NewsTopic | null; from?: number; count: number }) {
  const matching = (await allNews()).filter((n) => !topic || n.topic === topic);
  return { total: matching.length, items: matching.slice(from, from + count) };
}

export async function getNewsItem(slug: string): Promise<NewsItem | undefined> {
  const listed = (await allNews()).find((n) => n.slug === slug);
  if (!listed || sampleNews.includes(listed)) return listed;
  const item = (await rows<NewsFields>("news", `slug=eq.${encodeURIComponent(slug)}`)).find((n) => n.id === listed.id);
  return item && toNews(item);
}

export type Statement = { id?: string; slug: string; title: LocaleString; date: string; image?: string; pdf?: string; body?: LocaleString; /** The language shown where the text is missing in the reader's own. */ fallback?: Partial<Record<keyof LocaleString, keyof LocaleString>> };

export async function getStatements(): Promise<Statement[]> {
  const items = await rows<{ title: LocaleString; body: LocaleString; scan: string; pdf: string }>("statement", byDate());
  if (!items.length) return sample.statements;
  return items.map(({ id, slug, date, title, body, scan, pdf }) => {
    const text = allLanguages(body);
    const languages = ["fr", "en", "bn"] as const; // the order of allLanguages
    const shown = languages.find((l) => body?.[l]);
    const fallback = Object.fromEntries(languages.filter((l) => shown && !body?.[l]).map((l) => [l, shown]));
    return { id, slug, date, title: allLanguages(title), image: scan ?? undefined, pdf: pdf ?? undefined, body: text.fr ? text : undefined, fallback };
  });
}

export type Event = { id?: string; slug: string; title: LocaleString; location: string; startDate: string; image?: string };

export async function getEvents(): Promise<Event[]> {
  const items = await rows<{ title: LocaleString; location: string; image: string }>("event", "order=date.desc&limit=60");
  if (!items.length) return sample.events.map((e) => ({ ...e, title: allLanguages(e.title) }));
  return items.map(({ id, date, title, location, image }) => ({ id, slug: id, title: allLanguages(title), location: location ?? "", startDate: date, image: image ?? undefined }));
}

export type PressItem = { title: LocaleString; date: string; href?: string };
type Linked = { title: LocaleString; file: string; link: string };

export async function getPressItems(): Promise<PressItem[]> {
  const items = await rows<Linked>("pressItem", byDate());
  if (!items.length) return sample.pressItems.map((p) => ({ ...p, title: allLanguages(p.title) })).sort((a, b) => b.date.localeCompare(a.date));
  return items.map(({ date, title, file, link }) => ({ date, title: allLanguages(title), href: file ?? link ?? undefined }));
}

export type Album = { slug: string; title: LocaleString; details: LocaleString; images: string[] };

/** Folders of photos, the last one added first. */
export async function getGallery(): Promise<Album[]> {
  const items = await rows<Album>("galleryImage", `${byCreation}&limit=60`);
  // A draft may not have its photos yet.
  return items.flatMap(({ slug, title, details, images }) =>
    images?.length ? [{ slug, title: allLanguages(title), details: allLanguages(details), images }] : [],
  );
}

export async function getResources(): Promise<{ title: LocaleString; type: string; href?: string }[]> {
  const items = await rows<Linked>("resource", byCreation);
  if (!items.length) return sample.resources;
  return items.map(({ title, file, link }) => ({
    title: allLanguages(title),
    type: file?.split(".").pop()?.toUpperCase() ?? "WEB",
    href: file ?? link ?? undefined,
  }));
}
