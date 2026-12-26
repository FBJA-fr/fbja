import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/sampleData";
import { getGallery } from "@/lib/content";
import PageHead from "@/components/PageHead";
import { Tile, Tiles } from "@/components/Tile";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("gallery");

export default async function GalleryPage({ params }: LocaleParams) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("nav");
  const locale = (await getLocale()) as Locale;
  const albums = await getGallery();

  return (
    <div>
      <PageHead title={t("gallery")} />
      <div className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        {albums.length === 0 && <p className="text-lg text-ink/80">{t("galleryEmpty")}</p>}
        <Tiles>
          {albums.map((a) => (
            <Tile
              key={a.slug}
              href={`/gallery/${a.slug}`}
              title={a.title[locale]}
              body={a.details[locale]}
              meta={t("galleryCount", { n: a.images.length })}
              photo={a.images[0]}
            />
          ))}
        </Tiles>
      </div>
    </div>
  );
}
