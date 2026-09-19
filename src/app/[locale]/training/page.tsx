import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { Locale } from "@/lib/sampleData";
import { trainings } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

const trainingPhotos = ["/images/news-workshop.jpg", "/images/news-pressconf.jpg", "/images/news-members.jpg"];

export default function TrainingPage() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;

  return (
    <div>
      <PageHead title={t("training")} />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <ul className="laminate-flat divide-y divide-navy/15 px-6 sm:px-9">
          {trainings.map((tr, i) => (
            <li key={tr.slug} className="grid gap-5 py-7 sm:grid-cols-[13rem_1fr]">
              <span className="id-frame hidden h-fit sm:block">
                <span className="relative block aspect-4/3 overflow-hidden bg-navy/10">
                  <Image
                    src={trainingPhotos[i % trainingPhotos.length]}
                    alt=""
                    fill
                    sizes="208px"
                    className="object-cover"
                  />
                </span>
              </span>
              <div>
                <p className="text-sm font-semibold text-red">{tr.level[locale]}</p>
                <h2 className="mt-1 font-heading text-2xl font-bold leading-snug text-navy">{tr.title[locale]}</h2>
                <p className="mt-2 max-w-prose text-ink/80">{tr.description[locale]}</p>
              </div>
            </li>
          ))}
        </ul>
        <SampleNote />
      </div>
    </div>
  );
}
