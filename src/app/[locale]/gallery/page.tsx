import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/lib/sampleData";
import { galleryImages } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

export default function GalleryPage() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;

  return (
    <div>
      <PageHead title={t("gallery")} />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img) => (
            <figure key={img.caption[locale]} className="laminate-flat overflow-hidden">
              <div className="guilloche-dark aspect-4/3" aria-hidden="true" />
              <figcaption className="p-4 font-heading text-lg font-semibold text-navy">{img.caption[locale]}</figcaption>
            </figure>
          ))}
        </div>
        <SampleNote />
      </div>
    </div>
  );
}
