import { use } from "react";
import { useLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/sampleData";
import { trainings } from "@/lib/sampleData";
import { Tile, Tiles } from "@/components/Tile";
import JoinBand from "@/components/JoinBand";
import PageHead from "@/components/PageHead";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("training");

const trainingPhotos = ["/images/news-workshop.jpg", "/images/hero-press-1.jpg", "/images/news-members.jpg"];

export default function TrainingPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;

  return (
    <div>
      <PageHead title={t("training")} photo="/images/wide-film-gear.jpg" />

      <div className="mx-auto max-w-308 px-4 py-10 sm:py-12">
        <Tiles>
        {trainings.map((tr, i) => (
          <Tile
            key={tr.slug}
            meta={tr.level[locale]}
            title={tr.title[locale]}
            body={tr.description[locale]}
            photo={trainingPhotos[i % trainingPhotos.length]}
          />
        ))}
        </Tiles>
      </div>

      <JoinBand />
    </div>
  );
}
