import { useTranslations } from "next-intl";
import PageHead from "@/components/PageHead";
import Field from "@/components/Field";

export default function ContactPage() {
  const t = useTranslations("nav");
  const tc = useTranslations("contact");
  const tf = useTranslations("footer");

  return (
    <div>
      <PageHead title={t("contact")} />

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-16 sm:pb-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="laminate guilloche-dark overflow-hidden text-white">
          <span className="bridge-stripe" aria-hidden="true" />
          <dl className="space-y-6 p-6 sm:p-9">
            <div>
              <dt className="text-sm font-semibold text-white/75">{tc("addressLabel")}</dt>
              <dd className="mt-1 text-lg">{tf("address")}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-white/75">{tc("emailLabel")}</dt>
              <dd className="mt-1 wrap-break-word font-heading text-2xl font-bold">
                <a href={`mailto:${tf("email")}`} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {tf("email")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-white/75">{tc("legalLabel")}</dt>
              <dd className="mt-1 tabular-nums">{tf("siret")}</dd>
              <dd className="tabular-nums">{tf("rna")}</dd>
            </div>
          </dl>
        </div>

        <form className="laminate-flat grid gap-5 p-6 sm:p-9">
          <Field label={tc("formName")} name="name" required />
          <Field label={tc("formEmail")} name="email" type="email" required />
          <Field label={tc("formMessage")} name="message" multiline required />
          <button
            type="submit"
            className="caps min-h-12 justify-self-start rounded-md bg-red px-8 font-heading text-lg font-bold text-white transition-colors hover:bg-navy"
          >
            {tc("formSubmit")}
          </button>
        </form>
      </div>
    </div>
  );
}
