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
  const shown = statement.fallback?.[loc];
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

      <div className="mx-auto max-w-308 space-y-8 px-4 pb-10 sm:pb-14">
        {shown && (
          <p className="max-w-prose bg-mist/50 px-5 py-4 text-lg text-navy">{tNews("notTranslated", { shown })}</p>
        )}

        {/* The signed letter stays beside its text while reading */}
        <div className={statement.image && statement.body ? "grid gap-x-8 lg:gap-x-14 gap-y-8 md:grid-cols-[1fr_1.4fr]" : ""}>
          {statement.image && (
            <div className="max-w-xl self-start has-[.fixed]:z-60 md:sticky md:top-24">
              <ZoomableImage src={statement.image} className="aspect-3/4 overflow-hidden bg-mist/40" />
            </div>
          )}

          {statement.body &&
            (() => {
              const paragraphs = statement.body![loc].split("\n\n");
              const signature = paragraphs[paragraphs.length - 1];
              const isSignature = signature.split("\n").length > 1 && paragraphs.length > 1;
              const body = isSignature ? paragraphs.slice(0, -1) : paragraphs;
              // Letters open with a short place and date line; the paragraph after it is the opening.
              const opening = Math.max(0, body.findIndex((p) => p.length > 60));

              return (
                <article lang={shown} className="border-t border-navy/20 pt-8">
                  <div className="max-w-prose space-y-5">
                    {body.map((p, i) => (
                      <p
                        key={i}
                        className={
                          i === opening
                            ? "font-heading text-2xl leading-snug text-navy"
                            : "text-lg leading-relaxed text-ink/85"
                        }
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                  {isSignature && (
                    <p className="mt-10 max-w-prose whitespace-pre-line border-t border-navy/20 pt-5 text-ink/80">{signature}</p>
                  )}
                </article>
              );
            })()}
        </div>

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
            className="inline-flex min-h-12 items-center rounded border border-navy/30 px-6 font-bold transition-colors hover:bg-navy hover:text-white"
          >
            {tNav("statements")}
          </Link>
        </div>
      </div>
    </div>
  );
}
