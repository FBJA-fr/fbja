import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Organisation } from "@/lib/organisations";
import type { Locale } from "@/lib/sampleData";

/** An organisation on the homepage: logo, name and a few words. The whole card opens its website in a new tab. */
export default function OrganisationCard({ org }: { org: Organisation }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("organisations");
  // A light logo needs navy around it.
  const dark = org.logo === "dark";
  const card = `relative block h-full p-6 ${dark ? "bg-navy text-white" : "bg-white text-navy"}`;
  const content = (
    <>
      {org.logo !== "none" && (
        <span className="relative mb-5 block h-20">
          <Image src={`/images/organisations/${org.slug}.webp`} alt="" fill sizes="320px" className="object-contain object-left" />
        </span>
      )}
      <h4 className="text-2xl leading-tight group-hover:underline group-hover:decoration-1">{org.name}</h4>
      {org.full && <span className={`mt-1 block font-semibold leading-snug ${dark ? "" : "text-blue"}`}>{org.full}</span>}
      <span className={`mt-2 line-clamp-3 ${dark ? "text-white/85" : "text-ink/80"}`}>{org.text[locale]}</span>
    </>
  );
  return (
    <li className="w-[min(78vw,20rem)] shrink-0 snap-start">
      {org.url ? (
        <a href={org.url} target="_blank" rel="noopener" className={`group ${card} focus-visible:-outline-offset-4! ${dark ? "focus-visible:outline-white!" : ""}`}>
          {content}
          <span className="sr-only">{t("newTab")}</span>
        </a>
      ) : (
        <div className={card}>{content}</div>
      )}
    </li>
  );
}
