import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getStatements } from "@/lib/content";
import type { Locale } from "@/lib/sampleData";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import ZoomableImage from "@/components/ZoomableImage";
import { articleData, pageMetadata, summary } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Built on the first visit, then kept until something is published.
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const statement = (await getStatements()).find((s) => s.slug === slug);
  if (!statement) return {};
  const loc = locale as Locale;
  return pageMetadata(locale, `/news/statements/${slug}`, {
    title: statement.title[loc],
    description: summary(statement.body?.[loc] || statement.title[loc]),
    published: statement.date,
    index: Boolean(statement.id), // samples have no id
  });
}

export default async function StatementDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const statement = (await getStatements()).find((s) => s.slug === slug);
  if (!statement) notFound();

  const t = await getTranslations({ locale, namespace: "home" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tf = await getTranslations({ locale, namespace: "footer" });
  const tNews = await getTranslations({ locale, namespace: "news" });
  const loc = locale as Locale;
  const date = new Date(statement.date).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      {statement.id && (
        <JsonLd
          data={articleData(locale, `/news/statements/${slug}`, {
            title: statement.title[loc],
            description: summary(statement.body?.[loc] || statement.title[loc]),
            image: statement.image,
            date: statement.date,
          })}
        />
      )}
      <PageHead
        title={statement.title[loc]}
        lead={`${t("statementEyebrow")} · ${date}`}
        back={{ href: "/news/statements", label: tNav("statements") }}
        long
      />

      <div className="mx-auto max-w-3xl space-y-5 px-4 pb-10 sm:pb-14">
        {statement.image && (
          <ZoomableImage
            src={statement.image}
            className="panel aspect-3/4 overflow-hidden sm:aspect-4/3"
          />
        )}

        {statement.body &&
          (() => {
            const paragraphs = statement.body![loc].split("\n\n");
            const signature = paragraphs[paragraphs.length - 1];
            const isSignature = signature.split("\n").length > 1 && paragraphs.length > 1;
            const body = isSignature ? paragraphs.slice(0, -1) : paragraphs;

            return (
              <article className="py-4 sm:py-6">
                <div className="max-w-prose space-y-6">
                  {body.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "font-heading text-2xl font-semibold leading-snug text-navy sm:text-3xl"
                          : "text-lg leading-relaxed text-ink/85"
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>
                {isSignature && (
                  <p className="mt-8 whitespace-pre-line border-t border-navy/20 pt-5 text-ink/80">{signature}</p>
                )}
              </article>
            );
          })()}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/15 pt-5 text-navy">
          <a href={`mailto:${tf("email")}`} className="underline decoration-navy/40 underline-offset-4 hover:decoration-navy">
            {tf("email")}
          </a>
          {statement.pdf && (
            <a href={statement.pdf} className="inline-flex min-h-11 items-center font-semibold text-blue hover:underline">
              {tNews("pdf")}
            </a>
          )}
          <Link
            href="/news/statements"
            className="inline-flex min-h-12 items-center rounded border border-navy/30 px-6 font-heading font-bold transition-colors hover:bg-navy hover:text-white"
          >
            {tNav("statements")}
          </Link>
        </div>
      </div>
    </div>
  );
}
