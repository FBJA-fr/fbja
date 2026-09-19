import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/PageHead";
import { ArrowRightIcon } from "@/components/icons";

export default function AboutPage() {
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

      <div className="mx-auto max-w-6xl space-y-5 px-4 pb-16 sm:pb-20">
        {/* Mission and vision */}
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="laminate guilloche-dark overflow-hidden text-white">
            <span className="bridge-stripe" aria-hidden="true" />
            <div className="p-6 sm:p-9">
              <h2 className="caps font-heading text-3xl font-extrabold sm:text-4xl">{t("missionTitle")}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/85">{t("missionBody")}</p>
            </div>
          </div>
          <div className="laminate-flat p-6 sm:p-9">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{t("visionTitle")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">{t("visionBody")}</p>
          </div>
        </div>

        {/* What we do */}
        <div className="laminate-flat grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{tNav("whatWeDo")}</h2>
          <div className="max-w-prose space-y-5 text-lg leading-relaxed text-ink/85">
            <p>{t("whatWeDoP1")}</p>
            <p>{t("whatWeDoP2")}</p>
            <p>{t("whatWeDoP3")}</p>
          </div>
        </div>

        {/* Values */}
        <dl className="laminate-flat divide-y divide-navy/15 px-6 sm:px-9">
          {values.map((v) => (
            <div key={v.title} className="grid gap-2 py-6 sm:grid-cols-[1fr_2fr] sm:gap-14">
              <dt className="font-heading text-2xl font-bold text-navy">{v.title}</dt>
              <dd className="max-w-prose text-lg text-ink/80">{v.body}</dd>
            </div>
          ))}
        </dl>

        {/* Legal and next steps */}
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="laminate-flat p-6 sm:p-9">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{t("legalTitle")}</h2>
            <dl className="mt-4 space-y-1 tabular-nums text-ink/85">
              <dd>{tf("address")}</dd>
              <dd>{tf("siret")}</dd>
              <dd>{tf("rna")}</dd>
              <dd>
                <a href={`mailto:${tf("email")}`} className="underline">
                  {tf("email")}
                </a>
              </dd>
            </dl>
          </div>
          <div className="laminate guilloche p-6 sm:p-9">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{t("ctaJoinTitle")}</h2>
            <p className="mt-3 text-ink/80">{t("ctaJoinBody")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/membership"
                className="caps inline-flex min-h-12 items-center rounded-md bg-red px-7 font-heading text-lg font-bold text-white transition-colors hover:bg-navy"
              >
                {tNav("membership")}
              </Link>
              <Link
                href="/about/committee"
                className="caps group inline-flex min-h-12 items-center gap-2 rounded-md border-2 border-navy px-6 font-heading text-lg font-bold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                {tNav("committee")}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
