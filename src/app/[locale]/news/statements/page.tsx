import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import type { Locale } from "@/lib/sampleData";
import { getStatements } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/PageHead";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("statements");

export default async function StatementsPage({ params }: LocaleParams) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("nav");
  const locale = (await getLocale()) as Locale;
  const statements = await getStatements();

  return (
    <div>
      <PageHead title={t("statements")} />

      {/* Ruled lines: date, headline, and the signed letter when there is one */}
      <ul className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        {statements.map((s) => (
          <li key={s.slug} className="border-t border-navy/20 last:border-b">
            <Link href={`/news/statements/${s.slug}`} className="group grid gap-x-10 gap-y-3 py-9 sm:py-12 md:grid-cols-[11rem_1fr_7rem]">
              <span className="font-semibold text-blue md:pt-2">
                {new Date(s.date).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
              </span>
              <h2 lang={s.fallback?.[locale]} className="display max-w-3xl text-navy group-hover:underline group-hover:decoration-1">
                {s.title[locale]}
              </h2>
              {s.image && (
                <Image
                  src={s.image}
                  alt=""
                  width={1024}
                  height={1536}
                  sizes="112px"
                  className="h-auto w-28 border border-navy/15 transition-[scale] duration-500 motion-safe:group-hover:scale-105 max-md:hidden"
                />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
