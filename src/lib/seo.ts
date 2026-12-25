import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

/** The site's public address, without a slash at the end. */
export const siteUrl = (
  process.env.SITE_URL ||
  (process.env.NODE_ENV === "production" ? "https://www.fbja-fr.com" : "http://localhost:3000")
).replace(/\/$/, "");

/** The fixed pages. Each has its title and description in messages/*.json under `seo`. */
export const pages = {
  home: "",
  about: "/about",
  committee: "/about/committee",
  organisations: "/organisations",
  news: "/news",
  statements: "/news/statements",
  gallery: "/gallery",
  events: "/events",
  training: "/training",
  resources: "/resources",
  press: "/press",
  membership: "/membership",
  contact: "/contact",
};
type PageName = keyof typeof pages;

export type LocaleParams = { params: Promise<{ locale: string }> };

/** The address of a page in every language, for search engines. */
export const languageUrls = (path: string) => ({
  ...Object.fromEntries(routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
  "x-default": `${siteUrl}/${routing.defaultLocale}${path}`,
});

const ogLocales: Record<string, string> = { fr: "fr_FR", en: "en_US", bn: "bn_BD" };

type Page = {
  title: string;
  description?: string;
  /** A photo of the page, or else the site's card. */
  image?: string;
  /** Publication day of an article. */
  published?: string;
  /** False keeps the page out of search engines. */
  index?: boolean;
};

export async function pageMetadata(locale: string, path: string, { title, description, image, published, index = true }: Page): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "org" });
  const url = `${siteUrl}/${locale}${path}`;
  // Through the image optimizer: uploads can be far larger than what social networks accept.
  const card = image ? `${siteUrl}/_next/image?url=${encodeURIComponent(image)}&w=1200&q=75` : `${siteUrl}/images/share-card.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: t("nameFull"),
      locale: ogLocales[locale],
      images: [card],
      ...(published ? { type: "article", publishedTime: published } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [card] },
    ...(!index && { robots: { index: false } }),
  };
}

/** `generateMetadata` for one of the fixed pages. */
export const metadataFor =
  (name: PageName) =>
  async ({ params }: LocaleParams): Promise<Metadata> => {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "seo" });
    const title = t(`${name}.title`);
    const metadata = await pageMetadata(locale, pages[name], { title, description: t(`${name}.description`) });
    return name === "home" ? { ...metadata, title: { absolute: title } } : metadata; // it already says FBJA
  };

/** A description of at most 160 characters, cut between words. */
export const summary = (text: string) => {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length <= 160 ? line : `${line.slice(0, 159).replace(/\s+\S*$/, "")}…`;
};

/** The association in structured data; the homepage has the full version. */
export const organization = {
  "@type": "NGO",
  "@id": `${siteUrl}/#organization`,
  name: "France Bangladesh Journalists Association",
  url: siteUrl,
};

/** A news article or statement in structured data. */
export const articleData = (locale: string, path: string, a: { title: string; description: string; image?: string; date: string }) => ({
  "@type": "NewsArticle",
  headline: a.title,
  description: a.description,
  ...(a.image && { image: new URL(a.image, siteUrl).href }),
  datePublished: a.date,
  inLanguage: locale,
  mainEntityOfPage: `${siteUrl}/${locale}${path}`,
  author: organization,
  publisher: organization,
});
