import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import PageHead from "@/components/PageHead";
import Field from "@/components/Field";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("membership");

type Faq = { q: string; a: string };

export default function MembershipPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("nav");
  const tm = useTranslations("membership");
  const th = useTranslations("home");
  const faq = th.raw("faq") as Faq[];

  return (
    <div>
      <PageHead title={t("membership")} lead={tm("intro")} />

      <div className="mx-auto grid max-w-308 gap-3 px-4 pb-10 sm:pb-14 lg:grid-cols-[1.3fr_1fr]">
        <form className="panel grid gap-5 p-6 sm:grid-cols-2 sm:p-9">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy sm:col-span-2">{tm("formTitle")}</h2>
          <Field label={tm("formName")} name="name" required />
          <Field label={tm("formEmail")} name="email" type="email" required />
          <Field label={tm("formOutlet")} name="outlet" className="sm:col-span-2" />
          <Field label={tm("formMessage")} name="message" multiline rows={4} className="sm:col-span-2" />
          <button
            type="submit"
            className="min-h-12 justify-self-start rounded bg-red px-8 font-heading text-lg font-bold text-white transition-colors hover:bg-navy sm:col-span-2"
          >
            {tm("formSubmit")}
          </button>
        </form>

        <div className="panel p-6 sm:p-9">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{th("joinFaqTitle")}</h2>
          <div className="mt-3 divide-y divide-navy/20 border-y border-navy/20">
            {faq.map((item) => (
              <details key={item.q} className="group py-1">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-blue transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="pb-3 pr-8 text-ink/80">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
