import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { committee } from "@/lib/committee";
import { getGallery, getNews, getStatements } from "@/lib/content";
import { languageUrls, pages, siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [news, statements, albums] = await Promise.all([getNews({ count: Infinity }), getStatements(), getGallery()]);
  const paths: { path: string; lastModified?: string }[] = [
    ...Object.values(pages).map((path) => ({ path })),
    ...committee.map((m) => ({ path: `/members/${m.slug}` })),
    // Samples have no id: they stay out of search engines.
    ...news.items.filter((n) => n.id).map((n) => ({ path: `/news/${n.slug}`, lastModified: n.date })),
    ...statements.filter((s) => s.id).map((s) => ({ path: `/news/statements/${s.slug}`, lastModified: s.date })),
    ...albums.map((a) => ({ path: `/gallery/${a.slug}` })),
  ];
  return paths.flatMap(({ path, lastModified }) =>
    routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
