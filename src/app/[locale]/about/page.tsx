import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import Heading from "@/components/Heading";
import PageHead from "@/components/PageHead";
import { ArrowRightIcon } from "@/components/icons";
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
      <PageHead title={tNav("about")} lead={t("intro")} />

      {/* What we do beside the group photo, then mission, vision and values as plain text */}
      <section className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-14">
          <div className="frame relative aspect-video overflow-hidden">
            <Image src="/images/hero-v5.jpg" alt="" fill sizes="(min-width: 1232px) 572px, (min-width: 1024px) 50vw, 100vw" priority className="settle object-cover" />
          </div>
          <div>
            <Heading title={tNav("whatWeDo")} />
            <div className="space-y-4 leading-relaxed text-ink/85">
              <p>{t("whatWeDoP1")}</p>
              <p>{t("whatWeDoP2")}</p>
              <p>{t("whatWeDoP3")}</p>
            </div>
          </div>
        </div>
        <ul className="stagger mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
          {[{ title: t("missionTitle"), body: t("missionBody") }, { title: t("visionTitle"), body: t("visionBody") }, ...values].map((v) => (
            <li key={v.title}>
              <h2 className="text-lg font-bold leading-snug text-navy">{v.title}</h2>
              <p className="mt-1.5 text-ink/80">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Join and legal details */}
      <section className="mx-auto grid max-w-308 gap-3 px-4 pb-10 sm:pb-14 lg:grid-cols-[1.6fr_1fr]">
        <div className="bg-red p-6 text-white sm:p-9">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">{t("ctaJoinTitle")}</h2>
          <p className="mt-3 text-lg leading-relaxed">{t("ctaJoinBody")}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/membership"
              className="inline-flex min-h-12 items-center rounded bg-white px-7 text-lg font-bold text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-white!"
            >
              {tNav("membership")}
            </Link>
            <Link href="/about/committee" className="group inline-flex min-h-11 items-center gap-1.5 font-semibold hover:underline focus-visible:outline-white!">
              {tNav("committee")}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <div className="panel p-6 sm:p-9">
          <h2 className="font-heading text-xl font-bold text-navy">{t("legalTitle")}</h2>
          <ul className="mt-3 space-y-1 text-ink/85">
            <li>{tf("address")}</li>
            <li>{tf("siret")}</li>
            <li>{tf("rna")}</li>
            <li>
              <a href={`mailto:${tf("email")}`} className="underline">
                {tf("email")}
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
