import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Organisation } from "@/lib/organisations";
import type { Locale } from "@/lib/sampleData";

/** An organisation as a ruled row: logo, name and a few words. The whole row opens its website in a new tab. */
export default function OrganisationRow({ org, as: Title = "h3" }: { org: Organisation; as?: "h3" | "h4" }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("organisations");
  const content = (
    <>
      <span className={`flex h-20 items-center justify-center border border-navy/15 p-2.5 ${org.logo === "dark" ? "bg-navy-dark" : "bg-white"}`}>
        {org.logo === "none" ? (
          <span aria-hidden="true" className="font-heading text-2xl font-bold text-navy">{org.name}</span>
        ) : (
          <span className="relative block size-full">
            <Image src={`/images/organisations/${org.slug}.webp`} alt="" fill sizes="128px" className="object-contain" />
          </span>
        )}
      </span>
      <span className="block min-w-0">
        <Title className="text-xl leading-tight text-navy group-hover:underline group-hover:decoration-1">{org.name}</Title>
        {org.full && <span className="block font-semibold text-blue">{org.full}</span>}
        <span className="mt-1.5 block text-ink/80">{org.text[locale]}</span>
      </span>
    </>
  );
  const row = "grid grid-cols-[6rem_1fr] items-start gap-x-5 py-5 sm:grid-cols-[8rem_1fr]";
  return (
    <li className="border-t border-navy/15">
      {org.url ? (
        <a href={org.url} target="_blank" rel="noopener" className={`group ${row}`}>
          {content}
          <span className="sr-only">{t("newTab")}</span>
        </a>
      ) : (
        <div className={row}>{content}</div>
      )}
    </li>
  );
}
