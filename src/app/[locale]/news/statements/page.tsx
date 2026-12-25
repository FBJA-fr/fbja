import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import type { Locale } from "@/lib/sampleData";
import { getStatements } from "@/lib/content";
import { Tile, Tiles } from "@/components/Tile";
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

      <Tiles cols={3}>
        {statements.map((s) => (
          <Tile
            key={s.slug}
            href={`/news/statements/${s.slug}`}
            kicker={new Date(s.date).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
            title={s.title[locale]}
            glyph={s.image ? undefined : new Date(s.date).toLocaleDateString(locale, { day: "numeric" })}
          >
            {/* The signed letter stands at the bottom, its lower half out of sight. */}
            {s.image && (
              <span className="mt-auto block h-72 overflow-hidden px-10 pt-3">
                <Image
                  src={s.image}
                  alt=""
                  width={1024}
                  height={1536}
                  sizes="320px"
                  className="mx-auto h-auto w-full max-w-72 shadow-[0_0.5rem_2rem_rgb(0_21_64/0.25)]"
                />
              </span>
            )}
          </Tile>
        ))}
      </Tiles>
    </div>
  );
}
