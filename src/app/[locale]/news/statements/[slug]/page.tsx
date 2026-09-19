import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { statements, type Locale } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";
import ZoomableImage from "@/components/ZoomableImage";

export default async function StatementDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const statement = statements.find((s) => s.slug === slug);
  if (!statement) notFound();

  const t = await getTranslations({ locale, namespace: "home" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tf = await getTranslations({ locale, namespace: "footer" });
  const loc = locale as Locale;
  const date = new Date(statement.date).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <PageHead
        title={statement.title[loc]}
        lead={`${t("statementEyebrow")} · ${date}`}
        back={{ href: "/news/statements", label: tNav("statements") }}
        long
      />

      <div className="mx-auto max-w-3xl space-y-5 px-4 pb-16 sm:pb-20">
        {statement.image && (
          <ZoomableImage
            src={statement.image}
            className="laminate-flat aspect-3/4 overflow-hidden bg-white sm:aspect-4/3"
          />
        )}

        {statement.body &&
          (() => {
            const paragraphs = statement.body![loc].split("\n\n");
            const signature = paragraphs[paragraphs.length - 1];
            const isSignature = signature.split("\n").length > 1 && paragraphs.length > 1;
            const body = isSignature ? paragraphs.slice(0, -1) : paragraphs;

            return (
              <article className="laminate-flat p-6 sm:p-9">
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
                  <p className="mt-8 whitespace-pre-line border-t border-navy/15 pt-5 text-ink/80">{signature}</p>
                )}
              </article>
            );
          })()}

        <div className="laminate guilloche-dark flex flex-wrap items-center justify-between gap-4 p-6 text-white">
          <a href={`mailto:${tf("email")}`} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {tf("email")}
          </a>
          <Link
            href="/news/statements"
            className="caps inline-flex min-h-12 items-center rounded-md border-2 border-white px-6 font-heading text-lg font-bold transition-colors hover:bg-white hover:text-navy"
          >
            {tNav("statements")}
          </Link>
        </div>
      </div>
    </div>
  );
}
