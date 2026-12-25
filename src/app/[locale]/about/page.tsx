import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import JoinBand from "@/components/JoinBand";
import PageHead from "@/components/PageHead";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("about");

export default function AboutPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("about");
  const tNav = useTranslations("nav");
  const tf = useTranslations("footer");

  const values = [
    { title: t("valueEthicsTitle"), body: t("valueEthicsBody") },
    { title: t("valueSolidarityTitle"), body: t("valueSolidarityBody") },
    { title: t("valueBridgeTitle"), body: t("valueBridgeBody") },
  ];

  return (
    <div>
      <PageHead title={tNav("about")} lead={t("intro")} photo="/images/wide-newspaper.jpg" />

      {/* The first paragraph large, the others beside it */}
      <section className="mx-auto max-w-308 px-4 py-10 sm:py-14">
        <h2 className="display text-navy">{tNav("whatWeDo")}</h2>
        <div className="mt-6 grid gap-x-8 lg:gap-x-14 gap-y-6 md:grid-cols-[1.4fr_1fr]">
          <p className="text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{t("whatWeDoP1")}</p>
          <div className="space-y-4 text-ink/85">
            <p>{t("whatWeDoP2")}</p>
            <p>{t("whatWeDoP3")}</p>
          </div>
        </div>
      </section>

      {/* The members themselves, whole photo */}
      <div className="mx-auto max-w-308 px-4">
        <div className="relative aspect-video overflow-hidden">
          <Image src="/images/hero-v5.jpg" alt="" fill sizes="(min-width: 1232px) 1200px, 100vw" className="settle object-cover" />
        </div>
      </div>

      <section className="mx-auto max-w-308 px-4 py-10 sm:py-14">
        <div className="grid gap-x-8 lg:gap-x-14 gap-y-8 md:grid-cols-2">
          {[{ title: t("missionTitle"), body: t("missionBody") }, { title: t("visionTitle"), body: t("visionBody") }].map((v) => (
            <div key={v.title}>
              <h2 className="display text-navy">{v.title}</h2>
              <p className="mt-4 max-w-xl text-xl leading-relaxed text-ink/85">{v.body}</p>
            </div>
          ))}
        </div>
        <ul className="mt-10 grid gap-x-8 lg:gap-x-14 gap-y-8 border-t border-navy/15 pt-8 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title}>
              <h3 className="text-2xl leading-tight text-navy">{v.title}</h3>
              <p className="mt-2 text-ink/80">{v.body}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 text-2xl text-navy">{t("legalTitle")}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-10 gap-y-1 text-ink/85">
          <li>{tf("address")}</li>
          <li>{tf("siret")}</li>
          <li>{tf("rna")}</li>
          <li>
            <a href={`mailto:${tf("email")}`} className="underline">
              {tf("email")}
            </a>
          </li>
        </ul>
      </section>

      <JoinBand />
    </div>
  );
}
