import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import OrganisationRow from "@/components/OrganisationRow";
import PageHead from "@/components/PageHead";
import { organisations } from "@/lib/organisations";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("organisations");

export default function OrganisationsPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("organisations");

  return (
    <div>
      <PageHead title={t("title")} lead={t("lead")} />

      <div className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        <ul className="flex flex-wrap gap-x-8 border-t border-navy/15 pt-2">
          {organisations.map(({ region }) => (
            <li key={region}>
              <a href={`#${region}`} className="inline-flex min-h-11 items-center text-lg font-semibold text-blue hover:underline">
                {t(region)}
              </a>
            </li>
          ))}
        </ul>

        {organisations.map(({ region, groups }) => (
          <section key={region} id={region} className="scroll-mt-20 pt-8 sm:pt-10">
            <h2 className="display text-navy">{t(region)}</h2>
            {groups.map(({ key, items }) => (
              <div key={key ?? region} className="mt-5">
                {key && <h3 className="mb-3 text-2xl text-navy">{t(key)}</h3>}
                <ul className="grid gap-x-8 lg:gap-x-14 md:grid-cols-2">
                  {items.map((org) => (
                    <OrganisationRow key={org.slug} org={org} as={key ? "h4" : "h3"} />
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
