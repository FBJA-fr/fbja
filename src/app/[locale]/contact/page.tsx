import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import PageHead from "@/components/PageHead";
import Field from "@/components/Field";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("contact");

export default function ContactPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("nav");
  const tc = useTranslations("contact");
  const tf = useTranslations("footer");

  return (
    <div>
      <PageHead title={t("contact")} />

      <div className="mx-auto grid max-w-308 grid-cols-[minmax(0,1fr)] gap-3 px-4 pb-10 sm:pb-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="panel text-navy">
          <dl className="space-y-6 p-6 sm:p-9">
            <div>
              <dt className="text-sm font-semibold text-ink/75">{tc("addressLabel")}</dt>
              <dd className="mt-1 text-lg">{tf("address")}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-ink/75">{tc("emailLabel")}</dt>
              <dd className="mt-1 wrap-break-word font-heading text-xl font-bold sm:text-2xl">
                <a href={`mailto:${tf("email")}`} className="underline decoration-navy/40 underline-offset-4 hover:decoration-navy">
                  {tf("email")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-ink/75">{tc("legalLabel")}</dt>
              <dd className="mt-1">{tf("siret")}</dd>
              <dd>{tf("rna")}</dd>
            </div>
          </dl>
        </div>

        <form className="panel grid gap-5 p-6 sm:p-9">
          <Field label={tc("formName")} name="name" required />
          <Field label={tc("formEmail")} name="email" type="email" required />
          <Field label={tc("formMessage")} name="message" multiline required />
          <button
            type="submit"
            className="min-h-12 justify-self-start rounded bg-red px-8 font-heading text-lg font-bold text-white transition-colors hover:bg-navy"
          >
            {tc("formSubmit")}
          </button>
        </form>
      </div>
    </div>
  );
}
