import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import bn from "@/messages/bn.json";

// The three official names, each set in its own language, whatever the page locale.
const names = [
  { lang: "en", tag: "EN", value: en.org.tagline },
  { lang: "fr", tag: "FR", value: fr.org.tagline },
  { lang: "bn", tag: "বাং", value: bn.org.tagline },
] as const;

export default function HomeHero() {
  const t = useTranslations("home");
  const tOrg = useTranslations("org");
  const tNav = useTranslations("nav");
  const tf = useTranslations("footer");

  const assocNumber = tf("rna").replace(/^RNA:\s*/, "");
  const seat = tf("address").replace(/^[^,]+,\s*/, "").replace(/,\s*France$/, "");

  return (
    <section className="px-4 pb-14 pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        <article className="card-in laminate laminate-hero relative overflow-hidden">
          <div className="card-glare" aria-hidden="true" />

          <div className="flex items-end justify-between gap-4 bg-navy px-5 py-4 text-white sm:px-8">
            <p className="font-heading text-3xl font-extrabold leading-none tracking-wide sm:text-4xl">
              {tOrg("nameShort")}
            </p>
            <p className="text-right text-sm font-semibold leading-tight text-white/80">
              {t("cardNumber")}
              <span className="mt-0.5 block font-heading text-2xl font-bold tabular-nums tracking-wide text-white">
                {assocNumber}
              </span>
            </p>
          </div>
          <span className="bridge-stripe" aria-hidden="true" />

          <div className="guilloche grid gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
            <div>
              <h1 className="caps hero-title font-heading text-[clamp(2.75rem,7.2vw,5.5rem)] font-extrabold leading-[0.92] tracking-tight text-navy">
                {t("heroTitle")}
              </h1>
              <p className="mt-6 max-w-136 text-lg leading-relaxed text-ink/80">{t("heroSubtitle")}</p>
              <p className="mt-3 max-w-136 font-heading text-xl font-semibold text-red">
                {tOrg("taglineLine1")}
              </p>
            </div>

            <dl className="grid content-start gap-x-6 gap-y-5 text-navy sm:grid-cols-2 lg:grid-cols-1">
              <div className="sm:col-span-2 lg:col-span-1">
                <dt className="sr-only">{tOrg("nameFull")}</dt>
                {names.map((n) => (
                  <dd
                    key={n.lang}
                    lang={n.lang}
                    className="flex items-baseline gap-3 border-b border-navy/15 py-2 first:pt-0"
                  >
                    <span className="w-9 shrink-0 text-sm font-semibold text-navy/75">{n.tag}</span>
                    <span className="font-heading text-lg font-semibold leading-snug">{n.value}</span>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="text-sm font-semibold text-navy/75">{t("cardSeat")}</dt>
                <dd className="mt-1 font-heading text-lg font-semibold leading-snug">{seat}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-navy/75">{t("cardLanguages")}</dt>
                <dd className="mt-1 font-heading text-lg font-semibold leading-snug">{t("cardLanguagesValue")}</dd>
              </div>
              <div className="sm:col-span-2 lg:col-span-1 lg:mt-4">
                <Image
                  src="/images/fbja-logo.png"
                  alt={tOrg("nameFull")}
                  width={280}
                  height={96}
                  className="h-24 w-auto sm:h-28"
                />
              </div>
            </dl>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-navy/10 bg-paper px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-8">
            <Link
              href="/press"
              className="caps inline-flex min-h-12 items-center justify-center rounded-md border-2 border-navy px-6 font-heading text-lg font-bold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {tNav("press")}
            </Link>
            <Link
              href="/membership"
              className="caps inline-flex min-h-12 items-center justify-center rounded-md bg-red px-7 font-heading text-lg font-bold text-white transition-colors hover:bg-navy"
            >
              {t("cta")}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
