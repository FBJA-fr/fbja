import { useTranslations } from "next-intl";
import PageHead from "@/components/PageHead";
import Field from "@/components/Field";

type Faq = { q: string; a: string };

export default function MembershipPage() {
  const t = useTranslations("nav");
  const tm = useTranslations("membership");
  const th = useTranslations("home");
  const faq = th.raw("faq") as Faq[];

  return (
    <div>
      <PageHead title={t("membership")} lead={tm("intro")} />

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-16 sm:pb-20 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <form className="laminate guilloche grid gap-5 p-6 sm:grid-cols-2 sm:p-9">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy sm:col-span-2">{tm("formTitle")}</h2>
          <Field label={tm("formName")} name="name" required />
          <Field label={tm("formEmail")} name="email" type="email" required />
          <Field label={tm("formOutlet")} name="outlet" className="sm:col-span-2" />
          <Field label={tm("formMessage")} name="message" multiline rows={4} className="sm:col-span-2" />
          <button
            type="submit"
            className="caps min-h-12 justify-self-start rounded-md bg-red px-8 font-heading text-lg font-bold text-white transition-colors hover:bg-navy sm:col-span-2"
          >
            {tm("formSubmit")}
          </button>
        </form>

        <div className="laminate-flat p-6 sm:p-9">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{th("joinFaqTitle")}</h2>
          <div className="mt-3 divide-y divide-navy/15 border-y border-navy/15">
            {faq.map((item) => (
              <details key={item.q} className="group py-1">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-red transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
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
