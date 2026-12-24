import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/lib/sampleData";
import { getGallery } from "@/lib/content";
import { Tile, Tiles } from "@/components/Tile";
import PageHead from "@/components/PageHead";

export default async function GalleryPage() {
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
