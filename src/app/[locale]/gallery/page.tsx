import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/sampleData";
import { getGallery } from "@/lib/content";
import Image from "next/image";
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

      {/* One wide photo, then two beside each other, and again; a last one alone is wide too */}
      <ul className="mx-auto max-w-308 px-4 pb-10 sm:pb-14 grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {images.map((img, i) => {
          const wide = i % 3 === 0 || (i % 3 === 1 && i === images.length - 1);
          return (
            <li key={img.image} className={wide ? "sm:col-span-2" : ""}>
              <figure>
                <div className={`reveal relative overflow-hidden ${wide ? "aspect-3/2 sm:aspect-video" : "aspect-3/2"}`}>
                  <Image
                    src={img.image}
                    alt=""
                    fill
                    loading={i === 0 ? "eager" : "lazy"}
                    sizes={wide ? "(min-width: 1232px) 1200px, 100vw" : "(min-width: 1232px) 588px, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-heading text-xl text-navy">{img.caption[locale]}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
