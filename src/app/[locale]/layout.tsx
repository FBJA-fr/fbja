import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { Anek_Bangla, Libre_Franklin, Newsreader, Noto_Serif_Bengali } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import SmoothScroll from "@/components/SmoothScroll";
import { siteUrl } from "@/lib/seo";
import "../globals.css";

const franklin = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin"] });

/** Titles. Drawn in Paris for reading news; opsz sharpens it at large sizes. */
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], axes: ["opsz"] });

const anek = Anek_Bangla({ variable: "--font-anek", subsets: ["bengali"], preload: false });
const bengaliSerif = Noto_Serif_Bengali({ variable: "--font-bengali-serif", subsets: ["bengali"], preload: false });

/** What every page starts from; each adds its own title, description and addresses. */
export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const t = await getTranslations({ locale: (await params).locale, namespace: "org" });
  return { metadataBase: new URL(siteUrl), title: { default: t("nameFull"), template: `%s | ${t("nameShort")}` } };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const { seo: _, ...messages } = await getMessages(); // the browser has no use for these

  return (
    <html
      lang={locale}
      dir="ltr"
      className={`${franklin.variable} ${newsreader.variable} ${locale === "bn" ? `${anek.variable} ${bengaliSerif.variable}` : ""} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
          <SmoothScroll />
          {(await draftMode()).isEnabled && (
            <div lang="en" className="sticky bottom-0 z-50 flex flex-wrap items-center justify-center gap-x-6 bg-red px-4 py-1 text-white">
              <span className="font-bold">Preview: only you see this. Drafts are included.</span>
              {/* Not a Link: prefetching it would end the preview. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/admin/preview-exit" className="inline-flex min-h-11 items-center underline focus-visible:outline-white!">Back to editing</a>
            </div>
          )}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
