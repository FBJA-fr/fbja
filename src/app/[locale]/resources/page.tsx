import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/sampleData";
import { getResources } from "@/lib/content";
import { Tile, Tiles } from "@/components/Tile";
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

      <Tiles cols={3}>
        {resources.map((r) => (
          <Tile key={r.title.en} title={r.title[locale]} glyph={r.type} href={r.href} />
        ))}
      </Tiles>
    </div>
  );
}
