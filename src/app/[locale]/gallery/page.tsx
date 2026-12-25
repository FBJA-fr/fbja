import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/sampleData";
import { getGallery } from "@/lib/content";
import { Tile, Tiles } from "@/components/Tile";
import PageHead from "@/components/PageHead";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("gallery");

export default async function GalleryPage({ params }: LocaleParams) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("nav");
  const locale = (await getLocale()) as Locale;
  const images = await getGallery();

  return (
    <div>
      <PageHead title={t("gallery")} />

      <Tiles cols={3}>
        {images.map((img) => (
          <Tile key={img.image} title={img.caption[locale]} photo={img.image} />
        ))}
      </Tiles>
    </div>
  );
}
