import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/sampleData";
import { getResources } from "@/lib/content";
import PageHead from "@/components/PageHead";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("resources");

export default async function ResourcesPage({ params }: LocaleParams) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("nav");
  const locale = (await getLocale()) as Locale;
  const resources = await getResources();

  return (
    <div>
      <PageHead title={t("resources")} />

      <ul className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        {resources.map((r) => {
          const row = (
            <>
              <h2 className="text-2xl leading-tight text-navy group-hover:underline group-hover:decoration-1 sm:text-3xl">{r.title[locale]}</h2>
              <span className="shrink-0 font-semibold text-blue">{r.type}</span>
            </>
          );
          const rowClass = "group flex items-baseline justify-between gap-8 py-7 sm:py-9";
          return (
            <li key={r.title.en} className="border-t border-navy/20 last:border-b">
              {r.href ? (
                <a href={r.href} className={rowClass}>
                  {row}
                </a>
              ) : (
                <div className={rowClass.replace("group ", "")}>{row}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
